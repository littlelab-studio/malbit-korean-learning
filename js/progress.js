(() => {
  const STORAGE_KEY = "malbit-daily-progress-v1";
  const today = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        native: Array.isArray(value.native) ? value.native : [],
        learner: Array.isArray(value.learner) ? value.learner : []
      };
    } catch {
      return { native: [], learner: [] };
    }
  };
  let progress = read();

  const copy = {
    ko: {
      title: "나의 학습 진도", desc: "오늘의 퀴즈를 완료하면 학습 기록이 자동으로 저장돼요.",
      native: "우리말 학습", learner: "한국어 학습",
      done: "오늘 퀴즈 완료 · 자동 기록 ✓", pending: "오늘 퀴즈를 완료하면 자동으로 기록돼요.",
      count: (n) => `누적 ${n}일 완료`, today: "오늘의 학습 기록이 자동으로 저장됐어요!",
      streak: (n) => `연속 ${n}일 학습 중`, empty: "아직 기록이 없어요. 첫 학습을 체크해 보세요."
    },
    en: {
      title: "My learning progress", desc: "Your study record is saved automatically when you finish the daily quiz.",
      native: "Korean writing", learner: "Learning Korean",
      done: "Daily quiz completed · Saved ✓", pending: "Finish today’s quiz to save your progress automatically.",
      count: (n) => `${n} days completed`, today: "Today's study record was saved automatically!",
      streak: (n) => `${n}-day learning streak`, empty: "No records yet. Check off your first study day."
    },
    ja: {
      title: "学習の記録", desc: "今日のクイズを終えると、学習記録が自動で保存されます。",
      native: "韓国語表現", learner: "韓国語学習",
      done: "今日のクイズ完了・自動記録 ✓", pending: "今日のクイズを終えると自動で記録されます。",
      count: (n) => `${n}日完了`, today: "今日の学習記録が自動で保存されました！",
      streak: (n) => `${n}日連続で学習中`, empty: "記録はまだありません。最初の学習を記録しましょう。"
    },
    es: {
      title: "Mi progreso", desc: "Tu progreso se guarda automáticamente al terminar el cuestionario diario.",
      native: "Escritura coreana", learner: "Aprender coreano",
      done: "Cuestionario completado · Guardado ✓", pending: "Termina el cuestionario de hoy para guardar tu progreso automáticamente.",
      count: (n) => `${n} días completados`, today: "¡El progreso de hoy se ha guardado automáticamente!",
      streak: (n) => `Racha de ${n} días`, empty: "Aún no hay registros. Marca tu primer día de estudio."
    },
    pt: {
      title: "Meu progresso", desc: "Seu progresso é salvo automaticamente ao concluir o questionário diário.",
      native: "Escrita coreana", learner: "Aprender coreano",
      done: "Questionário concluído · Salvo ✓", pending: "Conclua o questionário de hoje para salvar seu progresso automaticamente.",
      count: (n) => `${n} dias concluídos`, today: "O progresso de hoje foi salvo automaticamente!",
      streak: (n) => `Sequência de ${n} dias`, empty: "Ainda não há registros. Marque seu primeiro dia de estudo."
    }
  };

  const consecutiveDays = (dates) => {
    const set = new Set(dates);
    let cursor = new Date();
    if (!set.has(today())) cursor.setDate(cursor.getDate() - 1);
    let total = 0;
    while (set.has(`${cursor.getFullYear()}-${String(cursor.getMonth()+1).padStart(2,"0")}-${String(cursor.getDate()).padStart(2,"0")}`)) {
      total++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return total;
  };

  function render() {
    const language = localStorage.getItem("malbit-language") || "ko";
    const t = copy[language] || copy.en;
    const date = today();
    document.getElementById("progressTitle").textContent = t.title;
    document.getElementById("progressDesc").textContent = t.desc;

  

  window.addEventListener("storage", () => {
    progress = read();
    render();
  });
  function markComplete(track) {
    if (track !== "native" && track !== "learner") return;
    const date = today();
    if (!progress[track].includes(date)) {
      progress[track].push(date);
      progress[track].sort();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
    render();
  }

  window.MALBIT_PROGRESS_MARK_COMPLETE = markComplete;
  window.MALBIT_PROGRESS_RENDER = render;
  render();
})();