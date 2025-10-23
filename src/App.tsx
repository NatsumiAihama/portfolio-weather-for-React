// reactのライブラリの中からuseStateの関数を取り出して使えるようにする
import { useState } from "react"
// FormtoとResultsとTitleのコンポーネントをAppへ取り込む
import Form from "./components/Form"
import Loading from "./components/Loading"
import Results from "./components/Results"
import Title from "./components/Title"

// ResultsStateクラスを作る
type ResultsState = {
  country:string
  cityName:string
  temprerature:string
  conditionText:string
  icon:string
}

const App = () =>{

  // setCityをString型で準備、中には何も入ってない（""）
  const [city,setCity] = useState<string>("")
  // setResults型をResultsState型で準備、最初は何も入っていない
      const [results, setResults] = useState<ResultsState>({
        country:"",
        cityName:"",
        temprerature:"",
        conditionText:"",
        icon:""
      })

      // ロード中だとわかるように表示する部分
      const [loading,setLoading] = useState<boolean>(false)
      // const[city,setCity] = useState<string>("")

      // React.FormEvent<HTMLFormElement> は TypeScriptで型を明確にするためのもの
      const getWeather = (e:React.FormEvent<HTMLFormElement>) =>{
          // フォームが送信されたときにページが再読み込みされるのを防ぐ
          e.preventDefault()
          // ロード中、loading stateをtrueへ
          setLoading(true)
          // APIから情報を持ってくる
          fetch(`https://api.weatherapi.com/v1/current.json?key=1606bd1ca7d94968bfc152026252106&q=${city}&aqi=no`)
            // fetchでもらってきた情報を受け取り、使いやすいjson形式へと変換
          .then(res =>res.json())
          // 変換後、dataの中に入れ、setResults型の中に情報を当てはめていく
          .then(data => {
            setResults({
              country:data.location.country,
              cityName:data.location.name,
              temprerature:data.current.temp_c,
              conditionText:data.current.condition.text,
              icon:data.current.condition.icon
            })
            // ロード終了後loading stateをfalseへ
            setLoading(false)
          })
      }
      

  return(
    <div className="wrapper">
        <div className="container">
          {/* 取り込んだコンポーネントを表示する */}
          <Title/>
          <Form setCity = {setCity} getWeather= {getWeather}/>
          <Results results = {results}/>
          {loading && <Loading/>}

        </div>
    </div>
  )
}

export default App