const dialog = document.querySelector('#noteDialog');
const dialogText = document.querySelector('#dialogText');

document.querySelectorAll('.open-note').forEach(button => {
  button.addEventListener('click', () => {
    dialogText.textContent = button.dataset.note;
    dialog.showModal();
  });
});

document.querySelector('#closeDialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

const thought = document.querySelector('#visitorThought');
const count = document.querySelector('#charCount');
const message = document.querySelector('#savedMessage');

thought.addEventListener('input', () => {
  count.textContent = `${thought.value.length} / 180`;
});

document.querySelector('#keepThought').addEventListener('click', () => {
  const value = thought.value.trim();
  if (!value) {
    message.textContent = '아직 기록할 문장이 없습니다.';
    thought.focus();
    return;
  }
  try {
    const entries = JSON.parse(localStorage.getItem('afterimage-notes') || '[]');
    entries.push({ text: value, createdAt: new Date().toISOString() });
    localStorage.setItem('afterimage-notes', JSON.stringify(entries));
    thought.value = '';
    count.textContent = '0 / 180';
    message.textContent = '이 기기에 문장을 보관했습니다. 외부 서버로 전송되지 않습니다.';
  } catch {
    message.textContent = '브라우저 저장 공간을 사용할 수 없습니다. 문장을 복사해 보관해 주세요.';
  }
});

// 의도적으로 소리를 자동 재생하지 않는다. 접근성과 사용자 통제를 우선한다.
const soundToggle = document.querySelector('#soundToggle');
soundToggle.addEventListener('click', () => {
  const pressed = soundToggle.getAttribute('aria-pressed') === 'true';
  soundToggle.setAttribute('aria-pressed', String(!pressed));
  document.querySelector('#soundLabel').textContent = pressed ? 'SOUND OFF' : 'SOUND CONCEPT';
  soundToggle.title = pressed ? '환경음 켜기' : '현재 버전에는 실제 환경음이 없습니다';
});
