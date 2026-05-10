// тилдер жөнүндө маалыматтар
const languagesData = {
  english: {
    name: "Английский",
    desc: "Международный язык общения",
    price: "4990 сом",
    freeLesson: {
      title: "Введение в английский язык",
      content: "<h3>Урок 1: Алфавит и произношение</h3><p>Английский алфавит состоит из 26 букв. Начнем с базовых звуков...</p><p>Буква A произносится как 'эй', B - 'би', C - 'си'. Практикуйтесь каждый день!</p><h3>Простые фразы:</h3><p>Hello - Привет<br>Good morning - Доброе утро<br>Thank you - Спасибо<br>How are you? - Как дела?</p>"
    }
  },
  turkish: {
    name: "Турецкий",
    desc: "Красивый язык с богатой культурой",
    price: "4490 сом",
    freeLesson: {
      title: "Введение в турецкий язык",
      content: "<h3>Урок 1: Турецкий алфавит</h3><p>Турецкий алфавит содержит 29 букв. Особые буквы: ğ, ı, ö, ş, ü.</p><h3>Базовые фразы:</h3><p>Merhaba - Здравствуйте<br>Teşekkür ederim - Спасибо<br>Evet - Да<br>Hayır - Нет<br>Nasılsın? - Как дела?</p>"
    }
  },
  korean: {
    name: "Корейский",
    desc: "Язык K-pop и дорам",
    price: "5990 сом",
    freeLesson: {
      title: "Введение в корейский язык",
      content: "<h3>Урок 1: Хангыль - корейский алфавит</h3><p>Хангыль состоит из 24 букв: 14 согласных и 10 гласных. Это один из самых логичных алфавитов в мире.</p><h3>Базовые фразы:</h3><p>안녕하세요 (Аннёнхасэйо) - Здравствуйте<br>감사합니다 (Камсахамнида) - Спасибо<br>네 (Нэ) - Да<br>아니요 (Анийо) - Нет</p>"
    }
  },
  japanese: {
    name: "Японский",
    desc: "Язык аниме и самураев",
    price: "6490 сом",
    freeLesson: {
      title: "Введение в японский язык",
      content: "<h3>Урок 1: Азбуки хирагана и катакана</h3><p>В японском языке три системы письма: хирагана, катакана и кандзи. Начнем с хираганы.</p><h3>Базовые фразы:</h3><p>こんにちは (Коннитива) - Здравствуйте<br>ありがとう (Аригато) - Спасибо<br>はい (Хай) - Да<br>いいえ (Ииэ) - Нет</p>"
    }
  },
  german: {
    name: "Немецкий",
    desc: "Язык философии и инженерии",
    price: "5290 сом",
    freeLesson: {
      title: "Введение в немецкий язык",
      content: "<h3>Урок 1: Немецкий алфавит и умлауты</h3><p>Немецкий алфавит имеет 26 букв + 3 умлаута (ä, ö, ü) и эсцет (ß).</p><h3>Базовые фразы:</h3><p>Hallo - Привет<br>Guten Morgen - Доброе утро<br>Danke - Спасибо<br>Wie geht's? - Как дела?</p>"
    }
  },
  russian: {
    name: "Русский",
    desc: "Язык Пушкина и Толстого",
    price: "3990 сом",
    freeLesson: {
      title: "Введение в русский язык",
      content: "<h3>Урок 1: Русский алфавит (кириллица)</h3><p>Русский алфавит состоит из 33 букв. Некоторые буквы похожи на латинские, но читаются по-другому.</p><h3>Базовые фразы:</h3><p>Здравствуйте - Приветствие<br>Спасибо - Благодарность<br>Да - Согласие<br>Нет - Отрицание<br>Как дела? - Вопрос о настроении</p>"
    }
  }
};

// тилдер тизмесин чыгаруу (languages.html)
function renderLanguagesList() {
  const container = document.getElementById("languagesList");
  if (!container) return;
  
  const languages = [
    { id: "english", name: "Английский", desc: "Международный язык", price: "4990 сом" },
    { id: "turkish", name: "Турецкий", desc: "Язык сериалов", price: "4490 сом" },
    { id: "korean", name: "Корейский", desc: "Язык K-pop", price: "5990 сом" },
    { id: "japanese", name: "Японский", desc: "Язык аниме", price: "6490 сом" },
    { id: "german", name: "Немецкий", desc: "Язык инженерии", price: "5290 сом" },
    { id: "russian", name: "Русский", desc: "Язык литературы", price: "3990 сом" }
  ];
  
  container.innerHTML = "";
  for (let i = 0; i < languages.length; i++) {
    const lang = languages[i];
    const card = document.createElement("a");
    card.className = "lang-card";
    card.href = "course.html?lang=" + lang.id;
    card.innerHTML = "<h3>" + lang.name + "</h3><p>" + lang.desc + "</p><div class='price-tag'>Полный курс: " + lang.price + "</div>";
    container.appendChild(card);
  }
}

// курс бетинин иштеши
function loadCoursePage() {
  const urlParams = new URLSearchParams(window.location.search);
  const langId = urlParams.get("lang");
  
  if (!langId || !languagesData[langId]) {
    window.location.href = "languages.html";
    return;
  }
  
  const lang = languagesData[langId];
  
  document.getElementById("courseTitle").innerText = lang.name + " язык";
  document.getElementById("courseDesc").innerText = lang.desc;
  document.getElementById("fullPrice").innerText = lang.price;
  
  // состояниеларды localStorage текшерүү
  const isPaid = localStorage.getItem("paid_" + langId) === "true";
  const freeLessonShown = localStorage.getItem("freeLesson_" + langId) === "true";
  
  if (isPaid) {
    showFullCourse(lang);
  } else if (freeLessonShown) {
    document.getElementById("freeLessonSection").style.display = "block";
    document.getElementById("lessonContent").innerHTML = lang.freeLesson.content;
  }
  
  // бесплатный урок кнопка
  const freeBtn = document.getElementById("freeLessonBtn");
  if (freeBtn) {
    freeBtn.addEventListener("click", function() {
      document.getElementById("freeLessonSection").style.display = "block";
      document.getElementById("lessonContent").innerHTML = lang.freeLesson.content;
      localStorage.setItem("freeLesson_" + langId, "true");
      window.scrollTo({ behavior: "smooth", top: document.getElementById("freeLessonSection").offsetTop - 100 });
    });
  }
  
  // купить курс кнопка
  const buyBtn = document.getElementById("buyCourseBtn");
  if (buyBtn) {
    buyBtn.addEventListener("click", function() {
      document.getElementById("paymentSection").style.display = "block";
      window.scrollTo({ behavior: "smooth", top: document.getElementById("paymentSection").offsetTop - 100 });
    });
  }
  
  // оплата формасы
  const paymentForm = document.getElementById("paymentForm");
  if (paymentForm) {
    paymentForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const name = document.getElementById("payName").value.trim();
      const email = document.getElementById("payEmail").value.trim();
      const cardNumber = document.getElementById("cardNumber").value.trim();
      const messageDiv = document.getElementById("paymentMessage");
      
      if (name === "" || email === "" || cardNumber === "") {
        messageDiv.innerHTML = "<div class='alert-danger'>Пожалуйста, заполните все поля!</div>";
        setTimeout(function() { messageDiv.innerHTML = ""; }, 3000);
        return;
      }
      
      if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        messageDiv.innerHTML = "<div class='alert-danger'>Введите корректный email!</div>";
        setTimeout(function() { messageDiv.innerHTML = ""; }, 3000);
        return;
      }
      
      if (cardNumber.length < 10) {
        messageDiv.innerHTML = "<div class='alert-danger'>Введите корректный номер карты!</div>";
        setTimeout(function() { messageDiv.innerHTML = ""; }, 3000);
        return;
      }
      
      // оплата ийгиликтүү
      localStorage.setItem("paid_" + langId, "true");
      localStorage.setItem("paidLangName", lang.name);
      localStorage.setItem("userName", name);
      
      messageDiv.innerHTML = "<div class='alert-success'>Оплата прошла успешно! Полный курс открыт.</div>";
      
      setTimeout(function() {
        messageDiv.innerHTML = "";
        document.getElementById("paymentSection").style.display = "none";
        showFullCourse(lang);
      }, 2000);
    });
  }
}

function showFullCourse(lang) {
  document.getElementById("fullCourseSection").style.display = "block";
  const fullContent = document.getElementById("fullCourseContent");
  fullContent.innerHTML = `
    <h3>Полный курс ${lang.name} языка</h3>
    <p>Доступно 30+ уроков:</p>
    <ul>
      <li>Урок 2: Основная грамматика</li>
      <li>Урок 3: Повседневные фразы</li>
      <li>Урок 4: Числа и время</li>
      <li>Урок 5: Семья и друзья</li>
      <li>Урок 6: Еда и рестораны</li>
      <li>Урок 7: Путешествия</li>
      <li>... и еще 23 урока</li>
    </ul>
    <p>Поздравляем! Вы успешно приобрели полный курс. Все уроки теперь доступны.</p>
    <p><strong>Совет:</strong> Учитесь регулярно, по 15-20 минут в день, и результат не заставит себя ждать!</p>
  `;
}

// кайсы баракча экенин аныктоо
if (window.location.pathname.indexOf("languages.html") > -1 || window.location.pathname.endsWith("languages.html")) {
  renderLanguagesList();
} else if (window.location.pathname.indexOf("course.html") > -1 || window.location.pathname.endsWith("course.html")) {
  loadCoursePage();
}