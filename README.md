# 🔵 BlueGuard-AI  

BlueGuard-AI is an **AI-powered security assistant** that helps monitor, detect, and respond to threats in real-time.  
It uses **FastAPI** for the backend and **React.js** for the frontend, making it fast, modern, and scalable.  

---

## 🚀 Features  
- 🔐 AI-driven security analysis  
- ⚡ Fast and lightweight API with FastAPI  
- 🎨 Modern UI built with React.js  
- 📊 Real-time visualization of results  
- 🌍 Easy to deploy and extend  

---

## 🛠 Tech Stack  
### Frontend  
- React.js  
- Axios (API requests)  
- TailwindCSS / CSS (styling)  

### Backend  
- Python 3.9+  
- FastAPI  
- Uvicorn (server)  
- Pydantic (data validation)  

---

## 📂 Project Structure  
```
BlueGuard-AI/
│
├── backend/          # FastAPI backend
│   ├── main.py       # API entry point
│   ├── requirements.txt
│
├── frontend/         # React frontend
│   ├── src/
│   ├── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup  

### 1️⃣ Clone the Repository  
```bash
git clone https://github.com/<your-username>/BlueGuard.git
cd BlueGuard
```

### 2️⃣ Backend Setup (FastAPI)  
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```
Backend will run on 👉 `http://127.0.0.1:8000`

### 3️⃣ Frontend Setup (React)  
```bash
cd frontend
npm install
npm start
```
Frontend will run on 👉 `http://localhost:3000`

---

## 📡 API Endpoints  
- `GET /` → Health check  
- `POST /analyze` → Analyze input using AI model  
- `GET /results` → Fetch analysis results  

---

## 🤝 Contributing  
Pull requests are welcome! For major changes, please open an issue first to discuss what you’d like to change.  

---

## 📜 License  
This project is licensed under the MIT License.  
