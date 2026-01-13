/** @type {HTMLFormElement} */
const $loginForm = document.forms['loginForm'];

$loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    /** @type {CustomLabelObject} */
    const emailLabel = labelObjectMap['loginEmailLabel'];
    emailLabel.hideWarning();
    if ($loginForm['email'].value === '') {
        emailLabel.showWarning('이메일을 입력해 주세요.');
        $loginForm['email'].focus();
        return;
    }
    if (!/^(?=.{8,50}$)([\da-zA-Z_.]{4,25})@([\da-z\-]+\.)?([\da-z\-]{2,})\.([a-z]{2,15}\.)?([a-z]{2,3})$/g.test($loginForm['email'].value)) {
        emailLabel.showWarning('올바른 이메일을 입력해 주세요.');
        $loginForm['email'].focus();
        $loginForm['email'].select();
        return;
    }
    /** @type {CustomLabelObject} */
    const passwordLabel = labelObjectMap['loginPasswordLabel'];
    passwordLabel.hideWarning();
    if ($loginForm['password'].value === '') {
        passwordLabel.showWarning('비밀번호를 입력해 주세요.');
        $loginForm['password'].focus();
        return;
    }
    if (!/^[\da-zA-Z`~!@#$%^&*()\-_=+\[{\]}\\|;:'",<.>/?]{6,50}$/g.test($loginForm['password'].value)) {
        passwordLabel.showWarning('올바른 비밀번호를 입력해 주세요.');
        $loginForm['password'].focus();
        $loginForm['password'].select();
        return;
    }
    const xhr = new XMLHttpRequest();
    const formData = new FormData();
    formData.append('email', $loginForm['email'].value);
    formData.append('password', $loginForm['password'].value);
    xhr.onreadystatechange = () => {
        if (xhr.readyState !== XMLHttpRequest.DONE) {
            return;
        }
        loading.hide();
        if (xhr.status < 200 || xhr.status >= 400) {
            dialog.showSimpleOk('오류', `요청을 처리하는 도중 오류가 발생하였습니다. 잠시 후 다시 시도해 주세요. (${xhr.status})`);
            return;    
        }
        const response = JSON.parse(xhr.responseText);
        switch (response.result) {
            case 'FAILURE':
                dialog.showSimpleOk('경고', '이메일 혹은 비밀번호가 올바르지 않습니다. 다시 확인해 주세요.', {
                    buttonOnclick: () => {
                        $loginForm['password'].focus();
                        $loginForm['password'].select();
                    }
                });
                break;
            case 'SUCCESS':
                if ($loginForm['remember'].checked === true) {
                    localStorage.setItem('login_email', $loginForm['email'].value);
                } else {
                    localStorage.removeItem('login_email');
                }
                location.href = '/user/my';
                break;
            default:
                dialog.showSimpleOk('경고', `서버가 알 수 없는 응답을 반환하였습니다. 잠시 후 다시 시도해 주세요. (${response.result})`);
        }
    };
    xhr.open('POST', '/user/login');
    xhr.send(formData);
    loading.show();
});

if (typeof localStorage.getItem('login_email') === 'string') {
    $loginForm['email'].value = localStorage.getItem('login_email');
    $loginForm['remember'].checked = true;
    $loginForm['password'].focus();
}



























