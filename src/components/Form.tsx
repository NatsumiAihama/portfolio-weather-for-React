// フォームを表示するクラス

type FormProps ={

    setCity:React.Dispatch<React.SetStateAction<string>>
    getWeather: (e: React.FormEvent<HTMLFormElement>) => void
}

const Form = (props:FormProps) =>{

    return(
        <form onSubmit={props.getWeather}>
            <input type ="text"
                name = "city"
                // フォームに薄く表示される→都市名
                placeholder = "都市名"
                onChange={e => props.setCity(e.target.value)}
                />
            {/* 送信ボタン→GetWeatherと表示 */}
            <button type = "submit">
                Get Weather
            </button>
        </form>

    )
}

export default Form