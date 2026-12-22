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
      title: "나의 학습 진도", desc: "오늘 공부를 마쳤다면 직접 체크해 보세요.",
      native: "우리말 학습", learner: "한국어 학습",
      done: "오늘 학습 완료 ✓", mark: "오늘 학습 체크하기",
      count: (n) => `누적 ${n}일 완료`, today: "오늘 학습을 완료했어요!",
      streak: (n) => `연속 ${n}일 학습 중`, empty: "아직 기록이 없어요. 첫 학습을 체크해 보세요."
    },
    en: {
      title: "My learning progress", desc: "Check off a day when you finish studying.",
      native: "Korean writing", learner: "Learning Korean",
      done: "Completed today ✓", mark: "Mark today complete",
      count: (n) => `${n} days completed`, today: "Today's study is complete!",
      streak: (n) => `${n}-day learning streak`, empty: "No records yet. Check off your first study day."
    },
    ja: {
      title: "学習の記録", desc: "今日の学習が終わったらチェックしましょう。",
      native: "韓国語表現", learner: "韓国語学習",
      done: "今日の学習完了 ✓", mark: "今日の学習を記録",
      count: (n) => `${n}日完了`, today: "今日の学習を記録しました！",
      streak: (n) => `${n}日連続で学習中`, empty: "記録はまだありません。最初の学習を記録しましょう。"
    },
    es: {
      title: "Mi progreso", desc: "Marca el día cuando termines de estudiar.",
      native: "Escritura coreana", learner: "Aprender coreano",
      done: "Completado hoy ✓", mark: "Marcar como completado",
      count: (n) => `${n} días completados`, today: "¡Has completado el estudio de hoy!",
      streak: (n) => `Racha de ${n} días`, empty: "Aún no hay registros. Marca tu primer día de estudio."
    },
    pt: {
      title: "Meu progresso", desc: "Marque o dia quando terminar de estudar.",
      native: "Escrita coreana", learner: "Aprender coreano",
      done: "Concluído hoje ✓", mark: "Marcar como concluído",
      count: (n) => `${n} dias concluídos`, today: "Você concluiu o estudo de hoje!",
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

    ["native", "learner"].forEach(track => {
      const dates = progress[track];
      const completed = dates.includes(date);
      document.getElementById(track + "ProgressName").textContent = t[track];
      document.getElementById(track + "ProgressCount").textContent = t.count(dates.length);
      document.getElementById(track + "ProgressStreak").textContent = t.streak(consecutiveDays(dates));
      const button = document.getElementById(track + "ProgressButton");
      button.textContent = completed ? t.done : t.mark;
      button.disabled = completed;
      button.classList.toggle("progress-done", completed);
    });

    const completedToday = progress.native.includes(date) || progress.learner.includes(date);
    document.getElementById("progressMessage").textContent = completedToday ? t.today : t.empty;
  }

  ["native", "learner"].forEach(track => {
    document.getElementById(track + "ProgressButton").addEventListener("click", () => {
      const date = today();
      if (!progress[track].includes(date)) {
        progress[track].push(date);
        progress[track].sort();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      }
      render();
    });
  });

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