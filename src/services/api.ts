const API_BASE_URL = 'http://localhost:5002/language-exams/api/v1';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  };
};

const handleResponse = async (response: Response) => {
  if (response.status === 401 || response.status === 403) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
    throw new Error('Session expired');
  }
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || `Request failed with status ${response.status}`);
  }
  return response.json();
};

export const fetchExams = async () => {
  const response = await fetch(`${API_BASE_URL}/exams`, {
    headers: getHeaders(),
  });
  return handleResponse(response);
};

export const fetchExamById = async (id: string) => {
  const response = await fetch(`${API_BASE_URL}/exams/${id}`, {
    headers: getHeaders(),
  });
  return handleResponse(response);
};

export const evaluateSubmission = async (text: string, prompt: string, examType: string) => {
  const response = await fetch(`${API_BASE_URL}/evaluate`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ text, prompt, examType }),
  });
  return handleResponse(response);
};

export const saveExamResult = async (resultData: any) => {
  const response = await fetch(`${API_BASE_URL}/results`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(resultData),
  });
  return handleResponse(response);
};

export const fetchPendingResults = async () => {
  const response = await fetch(`${API_BASE_URL}/results/pending`, {
    headers: getHeaders(),
  });
  return handleResponse(response);
};

export const fetchAllResults = async () => {
  const response = await fetch(`${API_BASE_URL}/results/all`, {
    headers: getHeaders(),
  });
  return handleResponse(response);
};

export const approveResult = async (id: number, status: string, adminFeedback: string) => {
  const response = await fetch(`${API_BASE_URL}/results/${id}/approve`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify({ status, adminFeedback }),
  });
  return handleResponse(response);
};

export const fetchAssignments = async () => {
  const response = await fetch(`${API_BASE_URL}/assignments`, {
    headers: getHeaders(),
  });
  return handleResponse(response);
};

export const createAssignment = async (userId: number, examId: number) => {
  const response = await fetch(`${API_BASE_URL}/assignments`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ userId, examId }),
  });
  return handleResponse(response);
};

export const deleteAssignment = async (id: number) => {
  const response = await fetch(`${API_BASE_URL}/assignments/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  if (response.status === 401 || response.status === 403) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
    throw new Error('Session expired');
  }
  if (!response.ok) throw new Error('Failed to delete assignment');
};

export const updateAssignmentStatus = async (examId: number, status: string) => {
  const response = await fetch(`${API_BASE_URL}/assignments/status`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify({ examId, status }),
  });
  return handleResponse(response);
};

export const fetchUsers = async () => {
  const response = await fetch(`${API_BASE_URL}/auth/users`, {
    headers: getHeaders(),
  });
  return handleResponse(response);
};

// Fetch student's own results
export const fetchMyResults = async () => {
  const response = await fetch(`${API_BASE_URL}/results/my`, {
    headers: getHeaders(),
  });
  return handleResponse(response);
};

