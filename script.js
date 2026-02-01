/**
 * 이메일 구독 폼 유효성 검사 및 접근성 강화 스크립트
 * 
 * 목적:
 * 1. 이메일 형식 검증 (RFC 5322 기준에 가까운 패턴)
 * 2. 웹 접근성(A11y) 준수 (ARIA 속성, 스크린 리더 지원)
 * 3. 에러 처리 및 사용자 피드백
 */

(function() {
  'use strict'; // 엄격 모드: 잠재적 버그 방지

  /**
   * DOM 요소 초기화 및 검증
   * 이유: 요소가 없을 경우 조기 종료하여 런타임 에러 방지
   */
  function initializeElements() {
    const elements = {
      form: document.getElementById('emailForm'),
      input: document.getElementById('emailInput'),
      errorIcon: document.getElementById('errorIcon'),
      errorMessage: document.getElementById('errorMessage')
    };

    // 필수 요소가 하나라도 없으면 에러 로그 후 종료
    // 이유: null.querySelector() 같은 치명적 에러 방지
    for (const [key, element] of Object.entries(elements)) {
      if (!element) {
        console.error(`[Email Form] 필수 요소를 찾을 수 없습니다: ${key}`);
        return null;
      }
    }

    return elements;
  }

  /**
   * 이메일 유효성 검사 (개선된 정규식)
   * 
   * 개선 사항:
   * - 연속된 점(..) 방지
   * - 시작/끝 점 방지
   * - @와 . 사이 최소 1글자 보장
   * - 도메인 최상위(.com, .kr 등) 2글자 이상
   * 
   * @param {string} email - 검사할 이메일 주소
   * @returns {boolean} 유효 여부
   */
  function isValidEmail(email) {
    // 빈 값이나 공백만 있는 경우 조기 반환
    // 이유: 불필요한 정규식 연산 방지
    if (!email || typeof email !== 'string') {
      return false;
    }

    // 개선된 이메일 정규식 패턴
    // [로컬파트]@[도메인].[최상위도메인]
    const emailPattern = /^[a-zA-Z0-9]([a-zA-Z0-9._-]{0,}[a-zA-Z0-9])?@[a-zA-Z0-9]([a-zA-Z0-9-]{0,}[a-zA-Z0-9])?(\.[a-zA-Z]{2,})+$/;
    
    // 추가 검증: 연속된 점이나 특수문자 중복 방지
    const hasConsecutiveDots = /\.\./.test(email);
    const hasConsecutiveSpecialChars = /[._-]{2,}/.test(email);
    
    return emailPattern.test(email) && !hasConsecutiveDots && !hasConsecutiveSpecialChars;
  }

  /**
   * 에러 상태 표시 (접근성 강화)
   * 
   * 접근성 개선:
   * - aria-invalid="true" 설정으로 스크린 리더에 에러 알림
   * - aria-describedby 연결로 에러 메시지 읽어줌
   * - role="alert"의 실시간 알림 활성화
   */
  function showValidationError(elements) {
    const { input, errorIcon, errorMessage } = elements;

    // 1. 입력 필드 에러 스타일 적용
    input.classList.add('!border-red-400', '!border-2');
    
    // 2. 접근성: 에러 상태 명시
    // 이유: 스크린 리더가 "이메일 주소, 잘못된 항목" 으로 읽어줌
    input.setAttribute('aria-invalid', 'true');
    
    // 3. 접근성: 에러 메시지와 연결
    // 이유: 스크린 리더가 에러 메시지 내용을 자동으로 읽어줌
    input.setAttribute('aria-describedby', 'errorMessage');

    // 4. 에러 아이콘 표시
    errorIcon.style.display = 'block';
    errorIcon.classList.remove('hidden');
    errorIcon.setAttribute('aria-hidden', 'false'); // 스크린 리더에 노출

    // 5. 에러 메시지 표시
    errorMessage.style.display = 'block';
    errorMessage.classList.remove('hidden');
    
    // 6. 접근성: 실시간 알림 활성화
    // 이유: role="alert"가 있어도 display:none이면 알림 안됨
    errorMessage.setAttribute('aria-live', 'assertive');
  }

  /**
   * 에러 상태 제거 (정상 상태로 복구)
   */
  function hideValidationError(elements) {
    const { input, errorIcon, errorMessage } = elements;

    // 1. 입력 필드 에러 스타일 제거
    input.classList.remove('!border-red-400', '!border-2');
    
    // 2. 접근성: 에러 상태 해제
    input.setAttribute('aria-invalid', 'false');
    input.removeAttribute('aria-describedby');

    // 3. 에러 아이콘 숨김
    errorIcon.style.display = 'none';
    errorIcon.classList.add('hidden');
    errorIcon.setAttribute('aria-hidden', 'true'); // 스크린 리더에서 숨김

    // 4. 에러 메시지 숨김
    errorMessage.style.display = 'none';
    errorMessage.classList.add('hidden');
    errorMessage.setAttribute('aria-live', 'off');
  }

  /**
   * 폼 제출 처리
   * 
   * @param {Event} event - Submit 이벤트
   * @param {Object} elements - DOM 요소들
   */
  function handleFormSubmit(event, elements) {
    // 기본 제출 동작 막기 (페이지 새로고침 방지)
    event.preventDefault();

    const { input } = elements;
    
    // 입력값 정제: 앞뒤 공백 제거
    // 이유: " test@email.com " 같은 입력도 올바르게 처리
    const emailValue = input.value.trim();

    // 유효성 검사
    if (!emailValue || !isValidEmail(emailValue)) {
      showValidationError(elements);
      
      // 접근성: 에러 발생 시 입력 필드로 포커스 이동
      // 이유: 키보드 사용자가 바로 수정 가능
      input.focus();
      
      return;
    }

    // 유효한 이메일: 에러 상태 제거
    hideValidationError(elements);

    // 성공 처리
    // 실무에서는 fetch()로 서버 전송
    alert('Thank you for subscribing!');
    
    // 입력 필드 초기화
    input.value = '';
    
    // 접근성: 성공 후 입력 필드로 포커스 유지
    input.focus();
  }

  /**
   * 입력 중 에러 상태 자동 제거
   * 
   * @param {Object} elements - DOM 요소들
   */
  function handleInputChange(elements) {
    const { input } = elements;
    
    // 에러 상태가 있을 때만 제거
    // 이유: 불필요한 DOM 조작 방지 (성능 최적화)
    if (input.getAttribute('aria-invalid') === 'true') {
      hideValidationError(elements);
    }
  }

  /**
   * 이벤트 리스너 등록
   * 
   * @param {Object} elements - DOM 요소들
   */
  function attachEventListeners(elements) {
    const { form, input } = elements;

    // 1. 폼 제출 이벤트
    form.addEventListener('submit', function(event) {
      handleFormSubmit(event, elements);
    });

    // 2. 입력 중 이벤트 (실시간 피드백)
    input.addEventListener('input', function() {
      handleInputChange(elements);
    });

    // 3. 접근성: 입력 필드에서 Enter 키 처리
    // 이유: 일부 브라우저에서 form 내부 input에서 Enter가 제대로 작동 안할 수 있음
    input.addEventListener('keydown', function(event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        form.dispatchEvent(new Event('submit'));
      }
    });
  }

  /**
   * 초기화 함수 (앱 진입점)
   */
  function init() {
    // DOM 요소 초기화
    const elements = initializeElements();
    
    // 초기화 실패 시 조기 종료
    if (!elements) {
      return;
    }

    // 이벤트 리스너 등록
    attachEventListeners(elements);

    // 디버깅용 로그 (프로덕션에서는 제거 가능)
    console.log('[Email Form] 초기화 완료');
  }

  // DOMContentLoaded: DOM 트리 구성 완료 후 실행
  // 이유: 모든 HTML 요소가 로드된 후 스크립트 실행 보장
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    // 이미 로드 완료된 경우 즉시 실행
    init();
  }

})(); // IIFE(즉시 실행 함수): 전역 스코프 오염 방지

