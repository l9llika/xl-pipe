// Открытие/закрытие карточек подарков
document.querySelectorAll('.gift').forEach(function (gift) {
  var togglers = gift.querySelectorAll('.gift__badge, .gift__front');

  function toggle() {
    var isOpen = gift.classList.toggle('gift--open');
    togglers.forEach(function (btn) {
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  togglers.forEach(function (btn) {
    btn.addEventListener('click', toggle);
  });
});

// Модальное окно: квиз и формы захвата
(function () {
  var modal = document.getElementById('modal');
  var dialog = modal.querySelector('.modal__dialog');
  var screens = modal.querySelectorAll('.modal__screen');
  var formTitle = document.getElementById('modal-form-title');
  var formSubtitle = document.getElementById('modal-form-subtitle');
  var formBack = document.getElementById('modal-form-back');
  var form = document.getElementById('modal-form');
  var submitBtn = form.querySelector('.modal__submit');
  var areaInput = document.getElementById('quiz-area');
  var areaNext = document.getElementById('quiz-area-next');

  var history = [];
  var answers = {};
  var lastOpener = null;

  var formConfigs = {
    'form-lead': {
      title: 'Введите ваш номер',
      subtitle: 'Мы подготовим расчёт и отправим вам его удобным для вас способом',
      back: true
    },
    'form-consult': {
      title: 'Введите ваш номер',
      subtitle: 'Чтобы получить консультацию по телефону',
      back: true
    },
    'form-zamer': {
      title: 'Введите ваш номер',
      subtitle: 'Мы согласуем с вами выезд замерщика',
      back: true
    },
    'contact': {
      title: 'Заполните форму для связи',
      subtitle: '',
      back: false
    }
  };

  function showScreen(name) {
    var screenName = formConfigs[name] ? 'form' : name;
    screens.forEach(function (screen) {
      screen.classList.toggle('modal__screen--active', screen.dataset.screen === screenName);
    });

    if (formConfigs[name]) {
      var config = formConfigs[name];
      formTitle.innerHTML = '<span>' + config.title + '</span>';
      formSubtitle.textContent = config.subtitle;
      formSubtitle.hidden = !config.subtitle;
      formBack.hidden = !config.back;
    }

    var active = modal.querySelector('.modal__screen--active');
    var focusable = active.querySelector('button, input');
    if (focusable) {
      focusable.focus();
    }
  }

  function goto(name) {
    var current = modal.querySelector('.modal__screen--active');
    if (current) {
      history.push(current.dataset.screen);
    }
    showScreen(name);
  }

  function back() {
    var prev = history.pop();
    if (prev) {
      showScreen(prev);
    }
  }

  function open(name) {
    answers = {};
    history = [];
    areaInput.value = '';
    lastOpener = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    showScreen(name);
  }

  function close() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    history = [];
    form.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = 'Отправить';
    if (lastOpener) {
      lastOpener.focus();
    }
  }

  document.querySelectorAll('[data-modal-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      open(btn.dataset.modalOpen);
    });
  });

  modal.querySelectorAll('[data-modal-close]').forEach(function (el) {
    el.addEventListener('click', close);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !modal.hidden) {
      close();
    }
  });

  modal.querySelectorAll('[data-goto]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.dataset.answer) {
        answers[btn.dataset.answer] = btn.dataset.value;
      }
      goto(btn.dataset.goto);
    });
  });

  modal.querySelectorAll('[data-modal-back]').forEach(function (btn) {
    btn.addEventListener('click', back);
  });

  areaNext.addEventListener('click', function () {
    answers.area = areaInput.value.trim() || 'не указана';
    goto('quiz-3');
  });

  areaInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      areaNext.click();
    }
  });

  // Имитация отправки формы
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправляем...';

    setTimeout(function () {
      history = [];
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = 'Отправить';
      showScreen('end');
    }, 900);
  });
})();

// Ротация менеджеров в блоке «Остались вопросы?»
(function () {
  var persons = [
    {
      img: 'assets/img/person-kamil.jpg',
      name: 'Васалов Камил',
      role: 'Менеджер по работе с клиентами'
    },
    {
      img: 'assets/img/person-elena.jpg',
      name: 'Чугуй Елена',
      role: 'Старший менеджер по работе с клиентами'
    },
    {
      img: 'assets/img/person-nadezhda.jpg',
      name: 'Васильева Надежда',
      role: 'Менеджер по работе с клиентами'
    },
    {
      img: 'assets/img/person-diana.jpg',
      name: 'Васильева Диана',
      role: 'Менеджер по работе с клиентами'
    }
  ];

  var figure = document.querySelector('.manager__person');
  var photo = document.getElementById('manager-photo');
  var name = document.getElementById('manager-name');
  var role = document.getElementById('manager-role');
  var current = 0;

  persons.forEach(function (person) {
    var img = new Image();
    img.src = person.img;
  });

  setInterval(function () {
    current = (current + 1) % persons.length;
    figure.classList.add('manager__person--fade');

    setTimeout(function () {
      var person = persons[current];
      photo.src = person.img;
      photo.alt = person.name + ' — ' + person.role.toLowerCase() + ' XL PIPE';
      name.textContent = person.name;
      role.textContent = person.role;
      figure.classList.remove('manager__person--fade');
    }, 400);
  }, 6000);
})();
