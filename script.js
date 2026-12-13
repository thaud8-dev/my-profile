// 1. [DOMContentLoaded 이벤트] 페이지 로드 완료 시 실행
document.addEventListener('DOMContentLoaded', () => {
    console.log('프로필 홈페이지가 성공적으로 로드되었습니다.');

    // 2. [click 이벤트] 다크모드 전환 버튼
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            themeBtn.textContent = isDark ? '☀️ 라이트모드' : '🌙 다크모드';
        });
    }

    // 3. [mouseover & mouseout 이벤트] 프로필 사진 확대 효과 (index.html)
    const profileImg = document.getElementById('my-photo');
    if (profileImg) {
        profileImg.addEventListener('mouseover', () => {
            profileImg.style.transform = 'scale(1.08)';
        });
        profileImg.addEventListener('mouseout', () => {
            profileImg.style.transform = 'scale(1.0)';
        });
    }

    // 4. [change 이벤트] 시간표 페이지 요일 하이라이트 필터 (timetable.html)
    const daySelect = document.getElementById('day-filter');
    if (daySelect) {
        daySelect.addEventListener('change', (e) => {
            const selectedDay = e.target.value; // 'all', 'mon', 'tue', 'wed', 'thu', 'fri'
            const cells = document.querySelectorAll('td[data-day]');
            
            cells.forEach(cell => {
                if (selectedDay === 'all') {
                    cell.style.backgroundColor = '';
                    cell.style.fontWeight = 'normal';
                } else if (cell.getAttribute('data-day') === selectedDay) {
                    cell.style.backgroundColor = 'rgba(52, 152, 219, 0.25)';
                    cell.style.fontWeight = 'bold';
                } else {
                    cell.style.backgroundColor = '';
                    cell.style.fontWeight = 'normal';
                }
            });
        });
    }

    // 5. [input 이벤트] 회원가입 자기소개 글자 수 실시간 카운트 (signup.html)
    const bioInput = document.getElementById('bio');
    const charCount = document.getElementById('char-count');
    if (bioInput && charCount) {
        bioInput.addEventListener('input', () => {
            charCount.textContent = `${bioInput.value.length} / 200자`;
        });
    }

    // 6. [keydown 이벤트] 회원가입 비밀번호 입력 시 CapsLock 경고 (signup.html)
    const pwInput = document.getElementById('user-pw');
    const capsWarning = document.getElementById('caps-warning');
    if (pwInput && capsWarning) {
        pwInput.addEventListener('keydown', (e) => {
            if (e.getModifierState && e.getModifierState('CapsLock')) {
                capsWarning.style.display = 'block';
            } else {
                capsWarning.style.display = 'none';
            }
        });
    }

    // 7. [submit 이벤트] 회원가입 폼 유효성 검사 및 제출 처리 (signup.html)
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault(); // 실제 서버 전송 방지

            const userId = document.getElementById('user-id').value;
            const interests = document.querySelectorAll('input[name="interest"]:checked');

            if (interests.length === 0) {
                alert('관심 분야를 최소 1개 이상 선택해주세요!');
                return;
            }

            alert(`${userId}님, 회원가입이 완료되었습니다! (과제용 데모 제출)`);
            signupForm.reset();
            if (charCount) charCount.textContent = '0 / 200자';
        });
    }
});