import express from "express"

const app = express()


app.get("/", (req, res) => {
  return res.send("<h1>안녕하세요?</h1> <h4> 웍스피어 배포 테스트 입니다.</h4>")
});

app.listen(3333, () => {
  console.log("Server is running on port 3333")
})