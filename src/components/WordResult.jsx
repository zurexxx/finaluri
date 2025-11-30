function WordResult({ data }) {

  
  const audioUrl = data.phonetics?.find(p => p.audio)?.audio;

  const playAudio = () => {
    if (!audioUrl) {
      alert("ამ სიტყვას აუდიო არ აქვს 😢");
      return;
    }

    const audio = new Audio(audioUrl);
    audio.play();
  };

  return (
    <div className="word-container">
      <div className="title-block">
        <h1>{data.word}</h1>
        <p className="phonetic">{data.phonetic}</p>

        {}
        <button className="audio-btn" onClick={playAudio}>
          ▶
        </button>
      </div>

      {data.meanings?.map((m, index) => (
        <div key={index} className="meaning-box">

          <h3>{m.partOfSpeech}</h3>

          <ul>
            {m.definitions.map((d, i) => (
              <li key={i}>{d.definition}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default WordResult;