(() => {
  const STORAGE_KEY = "malbit-daily-progress-v1";
  const today = () => {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth()+1).padStart(2,"0"), String(d.getDate()).padStart(2,"0")].join("-");
  };
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        native: Array.isArray(value.native) ? value.native : [],
        learner: Array.isArray(value.learner) ? value.learner : []
      };
    } catch (e) {
      return { native: [], learner: [] };
    }
  };
  let progress = read();

  const copy = {
    ko: {
      title: "나의 학습 진도", desc: "오늘의 퀴즈를 완료하면 학습 기록이 자동으로 저장돼요.",
      native: "우리말 학습", learner: "한국어 학습",
      done: "오늘 퀴즈 완료 · 자동 기록 ✓", pending: "오늘 퀴즈를 완료하면 자동으로 기록돼요.",
      count: n => `누적 ${n}일 완료`, today: "오늘의 학습 기록이 자동으로 저장됐어요!",
      streak: n => `연속 ${n}일 학습 중`, empty: "퀴즈를 완료하면 여기에 학습 기록이 표시돼요."
    },
    en: {
      title: "My learning progress", desc: "Your study record is saved automatically when you finish the daily quiz.",
      native: "Korean writing", learner: "Learning Korean",
      done: "Daily quiz completed · Saved ✓", pending: "Finish today’s quiz to save your progress automatically.",
      count: n => `${n} days completed`, today: "Today's study record was saved automatically!",
      streak: n => `${n}-day learning streak`, empty: "Complete a quiz to see your learning record here."
    },
    ja: {
      title: "学習の記録", desc: "今日のクイズを終えると、学習記録が自動で保存されます。",
      native: "韓国語表現", learner: "韓国語学習",
      done: "今日のクイズ完了・自動記録 ✓", pending: "今日のクイズを終えると自動で記録されます。",
      count: n => `${n}日完了`, today: "今日の学習記録が自動で保存されました！",
      streak: n => `${n}日連続で学習中`, empty: "クイズを完了すると、ここに学習記録が表示されます。"
    },
    es: {
      title: "Mi progreso", desc: "Tu progreso se guarda automáticamente al terminar el cuestionario diario.",
      native: "Escritura coreana", learner: "Aprender coreano",
      done: "Cuestionario completado · Guardado ✓", pending: "Termina el cuestionario de hoy para guardar tu progreso automáticamente.",
      count: n => `${n} días completados`, today: "¡El progreso de hoy se ha guardado automáticamente!",
      streak: n => `Racha de ${n} días`, empty: "Completa un cuestionario para ver tu progreso aquí."
    },
    pt: {
      title: "Meu progresso", desc: "Seu progresso é salvo automaticamente ao concluir o questionário diário.",
      native: "Escrita coreana", learner: "Aprender coreano",
      done: "Questionário concluído · Salvo ✓", pending: "Conclua o questionário de hoje para salvar seu progresso automaticamente.",
      count: n => `${n} dias concluídos`, today: "O progresso de hoje foi salvo automaticamente!",
      streak: n => `Sequência de ${n} dias`, empty: "Conclua um questionário para ver seu progresso aqui."
    }
  };

  const consecutiveDays = dates => {
    const set = new Set(dates);
    const cursor = new Date();
    if (!set.has(today())) cursor.setDate(cursor.getDate()-1);
    let total = 0;
    while (set.has([cursor.getFullYear(), String(cursor.getMonth()+1).padStart(2,"0"), String(cursor.getDate()).padStart(2,"0")].join("-"))) {
      total++;
      cursor.setDate(cursor.getDate()-1);
    }
    return total;
  };

  function render() {
    const language = localStorage.getItem("malbit-language") || "ko";
    const t = copy[language] || copy.en;
    const date = today();
    const title = document.getElementById("progressTitle");
    const desc = document.getElementById("progressDesc");
    if (!title || !desc) return;
    title.textContent = t.title;
    desc.textContent = t.desc;

    ["native", "learner"].forEach(track => {
      const dates = progress[track];
      const completed = dates.includes(date);
      const name = document.getElementById(track + "ProgressName");
      const count = document.getElementById(track + "ProgressCount");
      const streak = document.getElementById(track + "ProgressStreak");
      const status = document.getElementById(track + "ProgressStatus");
      if (name) name.textContent = t[track];
      if (count) count.textContent = t.count(dates.length);
      if (streak) streak.textContent = t.streak(consecutiveDays(dates));
      if (status) {
        status.textContent = completed ? t.done : t.pending;
        status.classList.toggle("progress-auto-done", completed);
      }
    });

    const completedToday = progress.native.includes(date) || progress.learner.includes(date);
    const message = document.getElementById("progressMessage");
    if (message) message.textContent = completedToday ? t.today : t.empty;
  }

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

  window.addEventListener("storage", () => {
    progress = read();
    render();
  });
  window.MALBIT_PROGRESS_MARK_COMPLETE = markComplete;
  window.MALBIT_PROGRESS_RENDER = render;
  render();
})();