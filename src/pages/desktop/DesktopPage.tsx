export default function DesktopPage() {
  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl p-10 text-center border border-gray-100">
        <h1 className="text-4xl font-black text-gray-900 mb-4">💻 데스크톱 버전 화면</h1>
        <p className="text-lg text-gray-600 mb-6">
          여기는 컴퓨터(PC) 브라우저로 접속했을 때 보여지는 영역이야.
        </p>
        <div className="p-8 bg-blue-50 text-blue-700 rounded-2xl font-medium inline-block">
          이제 이 파일 안에서 넓은 모니터 화면에 맞는 멋진 UI를 자유롭게 개발하면 돼! 🚀
        </div>
      </div>
    </div>
  );
}