* {
  box-sizing: border-box;
  font-family: Arial, Helvetica, sans-serif;
}

body {
  background: linear-gradient(135deg, #667eea, #764ba2);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.container {
  background: #fff;
  padding: 25px;
  width: 320px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
}

.container h2 {
  text-align: center;
  margin-bottom: 20px;
}

.output-box {
  display: flex;
  margin-bottom: 15px;
}

.output-box input {
  flex: 1;
  padding: 10px;
  font-size: 16px;
}

.output-box button {
  padding: 10px;
  cursor: pointer;
}

.settings {
  margin-bottom: 15px;
}

.setting {
  display: flex;
  justify-content: space-between;
  margin: 8px 0;
}

.generate-btn {
  width: 100%;
  padding: 10px;
  background: #667eea;
  border: none;
  color: #fff;
  font-size: 16px;
  cursor: pointer;
  border-radius: 5px;
}

.generate-btn:hover {
  background: #5a67d8;
}

#message {
  text-align: center;
  margin-top: 10px;
  color: green;
  font-size: 14px;
}
