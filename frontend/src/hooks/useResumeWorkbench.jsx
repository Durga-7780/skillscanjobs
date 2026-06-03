import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { analyzeResume, atsScore, getHistory, getRecommendations, getUploads, matchResume, uploadResume } from "../services/api";

const STORAGE_KEY = "job-scan-state";

const initialState = {
  userId: null,
  resumeText: "",
  jdText: "",
  analysis: null,
  atsSnapshot: null,
  recommendations: null,
  history: [],
  uploadedResumeId: null,
  uploadedFileName: "",
  uploadMessage: "",
  uploadedAt: "",
  uploadedDocuments: []
};

const ResumeWorkbenchContext = createContext(null);

export function ResumeWorkbenchProvider({ children }) {
  const [state, setState] = useState(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? { ...initialState, ...JSON.parse(saved) } : initialState;
  });
  const [loading, setLoading] = useState(false);
  const [bootstrapping, setBootstrapping] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    const load = async () => {
      try {
        const [recommendationsResult, historyResult, uploadsResult] = await Promise.allSettled([
          getRecommendations(),
          getHistory(),
          getUploads()
        ]);
        setState((current) => ({
          ...current,
          recommendations:
            recommendationsResult.status === "fulfilled" ? recommendationsResult.value : current.recommendations,
          history: historyResult.status === "fulfilled" ? historyResult.value.items || [] : current.history,
          uploadedDocuments: mergeUploadedDocuments(
            current.uploadedDocuments,
            uploadsResult.status === "fulfilled" ? mapUploadItems(uploadsResult.value.items || []) : [],
            current.uploadedFileName,
            current.uploadedAt
          )
        }));
      } catch (requestError) {
        setError(requestError?.response?.data?.detail || "");
      } finally {
        setBootstrapping(false);
      }
    };

    load();
  }, []);

  const updateField = (field, value) => {
    setState((current) => ({ ...current, [field]: value }));
  };

  const refreshSavedData = async () => {
    const [recommendationsResult, historyResult, uploadsResult] = await Promise.allSettled([
      getRecommendations(),
      getHistory(),
      getUploads()
    ]);

    setState((current) => ({
      ...current,
      recommendations: recommendationsResult.status === "fulfilled" ? recommendationsResult.value : current.recommendations,
      history: historyResult.status === "fulfilled" ? historyResult.value.items || [] : current.history,
      uploadedDocuments: mergeUploadedDocuments(
        current.uploadedDocuments,
        uploadsResult.status === "fulfilled" ? mapUploadItems(uploadsResult.value.items || []) : [],
        current.uploadedFileName,
        current.uploadedAt
      )
    }));

    if (
      recommendationsResult.status === "rejected" &&
      historyResult.status === "rejected" &&
      uploadsResult.status === "rejected"
    ) {
      setError("Upload succeeded, but dashboard data could not be refreshed.");
      return false;
    }

    return true;
  };

  const handleUpload = async (file) => {
    setLoading(true);
    setError("");
    try {
      const data = await uploadResume({ file });
      setState((current) => ({
        ...current,
        resumeText: data.extracted_text || "",
        uploadedResumeId: data.record_id,
        uploadedFileName: data.file_name || file.name,
        uploadMessage: data.message || "Resume uploaded successfully.",
        uploadedAt: new Date().toISOString(),
        uploadedDocuments: mergeUploadedDocuments(
          current.uploadedDocuments,
          [],
          data.file_name || file.name,
          new Date().toISOString()
        ),
        analysis: current.analysis ? { ...current.analysis, resume_data: data.parsed_preview } : current.analysis
      }));
      await refreshSavedData();
      return data;
    } catch (requestError) {
      const backendDetail =
        requestError?.response?.data?.detail ||
        requestError?.response?.data?.message ||
        requestError?.message;
      setError(backendDetail || "Unable to parse the uploaded resume.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const runAnalysis = async () => {
    if (!state.resumeText.trim()) {
      setError("Resume text is required.");
      return null;
    }

    setLoading(true);
    setError("");
    try {
      const payload = {
        user_id: state.userId,
        resume_id: state.uploadedResumeId,
        resume_text: state.resumeText,
        jd_text: state.jdText
      };
      const data = state.jdText.trim() ? await matchResume(payload) : await analyzeResume(payload);
      const ats = await atsScore({ resume_text: state.resumeText, jd_text: state.jdText });
      setState((current) => ({
        ...current,
        analysis: data,
        atsSnapshot: ats
      }));
      await refreshSavedData();
      return data;
    } catch (requestError) {
      const backendDetail =
        requestError?.response?.data?.detail ||
        requestError?.response?.data?.message ||
        requestError?.message;
      setError(backendDetail || "Analysis failed. Check backend configuration.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const runAtsScan = async () => {
    if (!state.resumeText.trim()) {
      setError("Resume text is required.");
      return null;
    }

    setLoading(true);
    setError("");
    try {
      const ats = await atsScore({ resume_text: state.resumeText, jd_text: state.jdText });
      setState((current) => ({
        ...current,
        atsSnapshot: ats
      }));
      return ats;
    } catch (requestError) {
      const backendDetail =
        requestError?.response?.data?.detail ||
        requestError?.response?.data?.message ||
        requestError?.message;
      setError(backendDetail || "ATS scan failed. Check backend configuration.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const value = useMemo(
    () => ({
      state,
      loading,
      bootstrapping,
      error,
      setError,
      updateField,
      handleUpload,
      runAnalysis,
      runAtsScan,
      refreshSavedData
    }),
    [state, loading, bootstrapping, error]
  );

  return <ResumeWorkbenchContext.Provider value={value}>{children}</ResumeWorkbenchContext.Provider>;
}

export function useResumeWorkbench() {
  const context = useContext(ResumeWorkbenchContext);
  if (!context) {
    throw new Error("useResumeWorkbench must be used inside ResumeWorkbenchProvider");
  }
  return context;
}

function mapUploadItems(items) {
  return items.map((item) => ({
    id: item.id,
    fileName: item.file_name,
    uploadedAt: item.uploaded_at,
    candidateName: item.candidate_name
  }));
}

function mergeUploadedDocuments(currentItems, apiItems, uploadedFileName, uploadedAt) {
  const merged = [...apiItems];

  if (uploadedFileName) {
    const localItem = {
      id: `local-${uploadedAt || uploadedFileName}`,
      fileName: uploadedFileName,
      uploadedAt: uploadedAt || new Date().toISOString(),
      candidateName: ""
    };
    merged.unshift(localItem);
  }

  currentItems.forEach((item) => {
    merged.push(item);
  });

  const deduped = [];
  const seen = new Set();
  merged.forEach((item) => {
    const key = `${item.fileName}-${item.uploadedAt}`;
    if (!seen.has(key)) {
      seen.add(key);
      deduped.push(item);
    }
  });

  return deduped.slice(0, 20);
}
