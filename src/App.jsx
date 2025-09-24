import './App.css'
import QuestionPage from './component/QuestionPage'
import Bodymain from './pages/Bodymain'
import ResultsPage from './pages/ResultsPage'
import ExamResultsPage from './pages/ResultsPage'
import ReviewSolution from './pages/ReviewSolution'
import Textscreen from './pages/Textscreen'

function App() {

  return (
    <>
     <Textscreen/>
     <Bodymain/>
     <QuestionPage/>
     <ResultsPage/>
     <ReviewSolution/>
     
    </>
  )
}

export default App
