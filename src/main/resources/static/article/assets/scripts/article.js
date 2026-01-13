const $main = document.getElementById('main');
/** @type {HTMLButtonElement} */
const $backButton = $main.querySelector(':scope > .content-wrapper > .button-container > button[name="back"]');
/** @type {HTMLButtonElement} */
const $modifyButton = $main.querySelector(':scope > .content-wrapper > .button-container > button[name="modify"]');
/** @type {HTMLButtonElement} */
const $deleteButton = $main.querySelector(':scope > .content-wrapper > .button-container > button[name="delete"]');
/** @type {HTMLFormElement} */
const $commentForm = document.forms['commentForm'];

/**
 * @param {number} id
 * @param {string} content */
const modifyComment = (id, content) => {
    const xhr = new XMLHttpRequest();
    const formData = new FormData();
    formData.append('id', id + '');
    formData.append('content', content);
    xhr.onreadystatechange = () => {
        if (xhr.readyState !== XMLHttpRequest.DONE) {
            return;
        }
        if (xhr.status < 200 || xhr.status >= 400) {
            dialog.showSimpleOk('오류', `요청을 처리하는 도중 오류가 발생하였습니다. 잠시 후 다시 시도해 주세요. (${xhr.status})`);
            return;
        }
        const response = JSON.parse(xhr.responseText);
        switch (response.result) {
            case 'FAILURE':
                dialog.showSimpleOk('경고', '알 수 없는 이유로 댓글을 수정하지 못하였습니다. 잠시 후 다시 시도해 주세요.');
                break;
            case 'FAILURE_SESSION':
                dialog.showSimpleYesNo('경고', '세션이 만료되었습니다. 지금 로그인하러 이동할까요?', {
                    yesButtonOnclick: () => window.open('/user/login', '_blank').focus()
                });
                break;
            case 'SUCCESS':
                loadComments();
                break;
            default:
                dialog.showSimpleOk('경고', `서버가 알 수 없는 응답을 반환하였습니다. 잠시 후 다시 시도해 주세요. (${response.result})`);
        }
    };
    xhr.open('PATCH', '/comment/');
    xhr.send(formData);
}

/** @param {number} id */
const deleteComment = (id) => {
    const xhr = new XMLHttpRequest();
    const formData = new FormData();
    formData.append('id', id + '');
    xhr.onreadystatechange = () => {
        if (xhr.readyState !== XMLHttpRequest.DONE) {
            return;
        }
        if (xhr.status < 200 || xhr.status >= 400) {
            dialog.showSimpleOk('오류', `요청을 처리하는 도중 오류가 발생하였습니다. 잠시 후 다시 시도해 주세요. (${xhr.status})`);
            return;
        }
        const response = JSON.parse(xhr.responseText);
        switch (response.result) {
            case 'FAILURE':
                dialog.showSimpleOk('경고', '알 수 없는 이유로 댓글을 삭제하지 못하였습니다. 잠시 후 다시 시도해 주세요.');
                break;
            case 'FAILURE_SESSION':
                dialog.showSimpleYesNo('경고', '세션이 만료되었습니다. 지금 로그인하러 이동할까요?', {
                    yesButtonOnclick: () => window.open('/user/login', '_blank').focus()
                });
                break;
            case 'SUCCESS':
                loadComments();
                break;
            default:
                dialog.showSimpleOk('경고', `서버가 알 수 없는 응답을 반환하였습니다. 잠시 후 다시 시도해 주세요. (${response.result})`);
        }
    };
    xhr.open('DELETE', '/comment/');
    xhr.send(formData);
}

/**
 * @param {string} content
 * @param {number|undefined} commentId
 * @param {function|undefined} onsuccess */
const writeComment = (content, commentId = undefined, onsuccess = undefined) => {
    const xhr = new XMLHttpRequest();
    const formData = new FormData();
    formData.append('articleId', new URL(location.href).searchParams.get('id'));
    formData.append('content', content);
    if (commentId != null) {
        formData.append('commentId', commentId + '');
    }
    xhr.onreadystatechange = () => {
        if (xhr.readyState !== XMLHttpRequest.DONE) {
            return;
        }
        if (xhr.status < 200 || xhr.status >= 400) {
            dialog.showSimpleOk('오류', `요청을 처리하는 도중 오류가 발생하였습니다. 잠시 후 다시 시도해 주세요. (${xhr.status})`);
            return;
        }
        const response = JSON.parse(xhr.responseText);
        switch (response.result) {
            case 'FAILURE':
                dialog.showSimpleOk('경고', '알 수 없는 이유로 댓글을 작성하지 못하였습니다. 잠시 후 다시 시도해 주세요.');
                break;
            case 'FAILURE_SESSION':
                dialog.showSimpleYesNo('경고', '세션이 만료되었습니다. 지금 로그인하러 이동할까요?', {
                    yesButtonOnclick: () => window.open('/user/login', '_blank').focus() // JS로 새 탭에서 새 페이지를 열기 위함
                });
                break;
            case 'SUCCESS':
                if (typeof onsuccess === 'function') {
                    onsuccess();
                }
                loadComments();
                break;
            default:
                dialog.showSimpleOk('경고', `서버가 알 수 없는 응답을 반환하였습니다. 잠시 후 다시 시도해 주세요. (${response.result})`);
        }
    };
    xhr.open('POST', '/comment/');
    xhr.send(formData);
}

/**
 * @param $list {HTMLElement}
 * @param comments {{id: number, articleId: number, userEmail: string, userNickname: string, commentId?: number, content: string, createdAt: string, updatedAt?:string, owner: boolean}[]}
 * @param allComments {{id: number, articleId: number, userEmail: string, userNickname: string, commentId?: number, content: string, createdAt: string, updatedAt?:string, owner: boolean}[]}
 * @param level {number} */
const appendComments = ($list, comments, allComments, level = 0) => {
    const domParser = new DOMParser();
    for (const comment of comments) {
        const $item = domParser.parseFromString(`
            <li class="item">
                <div class="top">
                    <span class="nickname">${comment.userNickname}</span>
                    <span class="-flex-stretch"></span>
                    ${comment.owner === true ? `
                    <a class="link modify" href="#" data-visible>수정</a>
                    <a class="link modify-complete" href="#">수정 완료</a>
                    <a class="link modify-cancel" href="#">수정 취소</a>
                    <a class="link delete" href="#" data-visible>삭제</a>` : ''}
                </div>
                <div class="content" data-visible>${comment.content}</div>
                ${comment.owner === true ? `
                <form novalidate class="modify-form">
                    <label class="-flex-stretch" data-object="label" data-name="contentLabel">
                        <textarea required autocomplete="off" maxlength="100" minlength="1" name="content" placeholder="댓글 내용을 입력해 주세요." rows="2" data-object="input" data-component="label.field" data-resize="none"></textarea>
                    </label>
                </form>` : ''}
                <form novalidate class="reply-form" style="margin-left: 2rem">
                    <input hidden name="commentId" type="hidden" value="${comment.id}">
                    <div class="top">
                        <span class="nickname">${comment.userNickname}</span>
                        <span class="-flex-stretch"></span>
                        <a class="link complete" href="#" data-visible>작성</a>
                        <a class="link cancel" href="#">취소</a>
                    </div>
                    <label class="-flex-stretch" data-object="label" data-name="contentLabel">
                        <textarea required autocomplete="off" maxlength="100" minlength="1" name="content" placeholder="댓글 내용을 입력해 주세요." rows="2" data-object="input" data-component="label.field" data-resize="none"></textarea>
                    </label>
                </form>
            </li>`, 'text/html').querySelector('li.item');
        const $content = $item.querySelector(':scope > .content');
        const $replyForm = $item.querySelector(':scope > .reply-form');
        $content.addEventListener('click', () => {
            $replyForm.setVisible(!$replyForm.isVisible()).reset();
            // $replyForm.reset();
        });
        $replyForm.querySelector(':scope > .top > .link.cancel').addEventListener('click', () => {
            $replyForm.hide().reset();
            // $replyForm.reset();
        });
        $replyForm.querySelector(':scope > .top > .link.complete').addEventListener('click', () => {
            if ($replyForm['content'].value === '') {
                $replyForm['content'].focus();
                return;
            }
            writeComment($replyForm['content'].value, comment.id, () => {
                $replyForm.hide();
            });
        });
        if (comment.owner === true) {
            const $modify = $item.querySelector(':scope > .top > .link.modify');
            const $modifyComplete = $item.querySelector(':scope > .top > .link.modify-complete');
            const $modifyCancel = $item.querySelector(':scope > .top > .link.modify-cancel');
            const $delete = $item.querySelector(':scope > .top > .link.delete');
            const $content = $item.querySelector(':scope > .content');
            const $modifyForm = $item.querySelector(':scope > .modify-form');
            $modify.addEventListener('click', (e) => {
                e.preventDefault();
                $modify.hide();
                $modifyComplete.show();
                $modifyCancel.show();
                $delete.hide();
                $content.hide();
                $modifyForm.show();
                $modifyForm['content'].value = comment.content;
                $modifyForm['content'].focus();
                $modifyForm['content'].select();
            });
            $modifyComplete.addEventListener('click', (e) => {
                e.preventDefault();
                if ($modifyForm['content'].value === comment.content) {
                    dialog.showSimpleOk('경고', '변경된 내용이 없습니다.');
                    return;
                }
                modifyComment(comment.id, $modifyForm['content'].value);
            });
            $modifyCancel.addEventListener('click', (e) => {
                e.preventDefault();
                $modify.show();
                $modifyComplete.hide();
                $modifyCancel.hide();
                $delete.show();
                $content.show();
                $modifyForm.hide();
            });
            $delete.addEventListener('click', (e) => {
                e.preventDefault();
                dialog.showSimpleYesNo('댓글 삭제', '정말로 해당 댓글을 삭제할까요? 삭제된 댓글은 복구할 수 없습니다.', {
                    yesButtonOnclick: () => {
                        deleteComment(comment.id);
                    }
                });
            });
        }
        $item.style.marginLeft = `${level * 2}rem`;
        $list.append($item);
        appendComments($list, allComments.filter((x) => x.commentId === comment.id), allComments, level + 1);
        // 재귀호출
    }
}

const loadComments = () => {
    /** @type {HTMLElement} */
    const $count = $main.querySelector(':scope > .content-wrapper > .comment-container > .title > .count');
    /** @type {HTMLElement} */
    const $list = $main.querySelector(':scope > .content-wrapper > .comment-container > .list');
    /** @type {HTMLElement} */
    const $errorMessage = $list.querySelector(':scope > .message.error');
    /** @type {HTMLElement} */
    const $emptyMessage = $list.querySelector(':scope > .message.empty');
    /** @type {HTMLElement} */
    const $loadingMessage = $list.querySelector(':scope > .message.loading');
    const xhr = new XMLHttpRequest();
    xhr.onreadystatechange = () => {
        if (xhr.readyState !== XMLHttpRequest.DONE) {
            return;
        }
        $loadingMessage.hide();
        if (xhr.status < 200 || xhr.status >= 400) {
            $errorMessage.show();
            return;
        }
        /** @type {{id: number, articleId: number, userEmail: string, userNickname: string, commentId?: number, content: string, createdAt: string, updatedAt?:string, owner: boolean}[]} */
        const response = JSON.parse(xhr.responseText);
        $count.innerText = response.length.toLocaleString();
        if (response.length === 0) {
            $emptyMessage.show();
            return;
        }
        appendComments($list, response.filter((x) => x.commentId == null), response);
    };
    xhr.open('GET', `/comment/all?articleId=${new URL(location.href).searchParams.get('id')}`);
    xhr.send();
    $count.innerText = '0';
    $list.querySelectorAll(':scope > .item').forEach(($item) => $item.remove());
    $errorMessage.hide();
    $emptyMessage.hide();
    $loadingMessage.show();
}

$backButton.addEventListener('click', () => {
    location.href = `/board/list?id=${$backButton.dataset['boardId']}`;
});

if ($modifyButton != null) {
    $modifyButton.addEventListener('click', () => location.href = `/article/modify?id=${new URL(location.href).searchParams.get('id')}`);
}

if ($deleteButton != null) {
    $deleteButton.addEventListener('click', () => {
        dialog.showSimpleYesNo('경고', '정말로 게시글을 삭제할까요? 삭제된 게시글은 복구할 수 없습니다.', {
            yesButtonOnclick: () => {
                const xhr = new XMLHttpRequest();
                const formData = new FormData();
                formData.append('id', new URL(location.href).searchParams.get('id')); // id를 가지는 hidden input이 없어서 그냥 주소에서 따옴(상관 없음)
                xhr.onreadystatechange = () => {
                    if (xhr.readyState !== XMLHttpRequest.DONE) {
                        return;
                    }
                    if (xhr.status < 200 || xhr.status >= 400) {
                        dialog.showSimpleOk('오류', `요청을 처리하는 도중 오류가 발생하였습니다. 잠시 후 다시 시도해 주세요. (${xhr.status})`);
                        return;
                    }
                    const response = JSON.parse(xhr.responseText);
                    switch (response.result) {
                        case 'FAILURE':
                            dialog.showSimpleOk('경고', '알 수 없는 이유로 게시글을 삭제하지 못하였습니다. 잠시 후 다시 시도해 주세요.');
                            break;
                        case 'FAILURE_SESSION':
                            dialog.showSimpleYesNo('경고', '세션이 만료되었습니다. 지금 로그인하러 이동할까요?', {
                                yesButtonOnclick: () => window.open('/user/login', '_blank').focus() // JS로 새 탭에서 새 페이지를 열기 위함
                            });
                            break;
                        case 'SUCCESS':
                            dialog.showSimpleOk('알림', '게시글을 성공적으로 삭제하였습니다.', {
                                buttonOnclick: () => $backButton.click()
                            });
                            break;
                        default:
                            dialog.showSimpleOk('경고', `서버가 알 수 없는 응답을 반환하였습니다. 잠시 후 다시 시도해 주세요. (${response.result})`);
                    }
                };
                xhr.open('DELETE', '/article/');
                xhr.send(formData);
            }
        });
    });
}

$commentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if ($commentForm['submit'].disabled === true) {
        return;
    }
    /** @type {CustomLabelObject} */
    const contentLabel = labelObjectMap['contentLabel'];
    contentLabel.hideWarning();
    if ($commentForm['content'].value === '') {
        contentLabel.showWarning('내용을 입력해 주세요.');
        $commentForm['content'].focus();
        return;
    }
    writeComment($commentForm['content'].value, undefined, () => {
        $commentForm['content'].value = '';
        $commentForm['content'].focus();
    });
});

loadComments();













