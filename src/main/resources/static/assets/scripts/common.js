HTMLElement.VISIBLE_ATTR_NAME = 'data-visible';

/** @return {HTMLElement} */
HTMLElement.prototype.hide = function () {
    this.removeAttribute(HTMLElement.VISIBLE_ATTR_NAME);
    return this;
}

/** @return {boolean} */
HTMLElement.prototype.isVisible = function () {
    return this.hasAttribute(HTMLElement.VISIBLE_ATTR_NAME);
}

/**
 * @param {boolean} b
 * @return {HTMLElement} */
HTMLElement.prototype.setVisible = function (b) {
    if (b === true) {
        this.setAttribute(HTMLElement.VISIBLE_ATTR_NAME, '');
    } else if (b === false) {
        this.removeAttribute(HTMLElement.VISIBLE_ATTR_NAME);
    }
    return this;
}

/** @return {HTMLElement} */
HTMLElement.prototype.show = function () {
    this.setAttribute(HTMLElement.VISIBLE_ATTR_NAME, '');
    return this;
}

class CustomObject {
    static ATTR_NAME = 'data-object';
    static COMP_ATTR_NAME = 'data-component';
}

class Dialog {
    static ATTR_VALUE = 'dialog';
    static MODAL_COLLAPSED_ATTR_NAME = 'data-collapsed';
    static MODAL_ATTR_VALUE = 'dialog.modal';
    static MODAL_TITLE_ATTR_VALUE = 'dialog.modal.title';
    static MODAL_CONTENT_ATTR_VALUE = 'dialog.modal.content';
    static MODAL_BUTTON_CONTAINER_ATTR_VALUE = 'dialog.modal.buttonContainer';
    static MODAL_BUTTON_ATTR_VALUE = 'dialog.modal.button';

    /** @type {HTMLElement} */
    $element;
    /** @type {HTMLElement[]} */
    $modals = [];

    /** @param {{$element?: HTMLElement}} args */
    constructor(args = {}) {
        if (args?.$element == null) {
            args ??= {};
            args.$element = document.createElement('div');
            args.$element.setAttribute(CustomObject.ATTR_NAME, Dialog.ATTR_VALUE);
            document.body.prepend(args.$element);
        }
        this.$element = args.$element;
    }

    /**
     * @param {HTMLElement} $modal
     * @return {boolean} */
    hide($modal) {
        const modalIndex = this.$modals.indexOf($modal);
        if (modalIndex === -1) {
            return false;
        }
        $modal.hide();
        setTimeout(() => $modal.remove(), 1000);
        this.$modals.splice(modalIndex, 1);
        if (this.$modals.length === 0) {
            this.$element.hide();
        } else {
            this.$modals.at(-1).removeAttribute(Dialog.MODAL_COLLAPSED_ATTR_NAME);
        }
        return true;
    }

    /**
     * @param {{title: string, content: string, isContentHtml?: boolean, buttons?: {caption: string, onclick?: function(HTMLElement?)}[]}} args
     * @return {HTMLElement} */
    show(args) {
        const $modal = document.createElement('div');
        $modal.setAttribute(CustomObject.COMP_ATTR_NAME, Dialog.MODAL_ATTR_VALUE);
        const $title = document.createElement('div');
        $title.setAttribute(CustomObject.COMP_ATTR_NAME, Dialog.MODAL_TITLE_ATTR_VALUE);
        $title.innerText = args.title;
        const $content = document.createElement('div');
        $content.setAttribute(CustomObject.COMP_ATTR_NAME, Dialog.MODAL_CONTENT_ATTR_VALUE);
        if (args.isContentHtml === true) {
            $content.innerHTML = args.content;
        } else {
            $content.innerText = args.content;
        }
        $modal.append($title, $content);
        if (args.buttons != null && args.buttons.length > 0) {
            const $buttonContainer = document.createElement('div');
            $buttonContainer.setAttribute(CustomObject.COMP_ATTR_NAME, Dialog.MODAL_BUTTON_CONTAINER_ATTR_VALUE);
            for (const button of args.buttons) {
                const $button = document.createElement('button');
                $button.setAttribute(CustomObject.COMP_ATTR_NAME, Dialog.MODAL_BUTTON_ATTR_VALUE);
                $button.innerText = button.caption;
                if (typeof button.onclick === 'function') {
                    $button.addEventListener('click', () => button.onclick($modal));
                }
                $buttonContainer.append($button);
            }
            $modal.append($buttonContainer);
        }
        this.$modals.forEach(($modal) => $modal.setAttribute(Dialog.MODAL_COLLAPSED_ATTR_NAME, ''));
        this.$modals.push($modal);
        this.$element.append($modal);
        this.$element.show();
        setTimeout(() => $modal.show(), 50);
        return $modal;
    }

    /**
     * @param {string} title
     * @param {string} content
     * @param {{isContentHtml?: boolean, buttonCaption?: string, buttonOnclick?: function(HTMLElement?)}|undefined} args
     * @return {HTMLElement} */
    showSimpleOk(title, content, args = {isContentHtml: false, buttonCaption: '확인', buttonOnclick: undefined}) {
        return this.show({
            title: title,
            content: content,
            isContentHtml: args?.isContentHtml,
            buttons: [
                {
                    caption: args?.buttonCaption ?? '확인',
                    onclick: ($modal) => {
                        this.hide($modal);
                        if (typeof args?.buttonOnclick === 'function') {
                            args?.buttonOnclick($modal);
                        }
                    }
                }
            ]
        });
    }

    /**
     * @param {string} title
     * @param {string} content
     * @param {{isContentHtml?: boolean, yesButtonCaption?: string, yesButtonOnclick?: function(HTMLElement?), noButtonCaption?: string, noButtonOnclick?: function(HTMLElement?)}|undefined} args
     * @return {HTMLElement} */
    showSimpleYesNo(title, content, args = {isContentHtml: false, yesButtonCaption: '네', yesButtonOnclick: undefined, noButtonCaption: '아니요', noButtonOnclick: undefined}) {
        return this.show({
            title: title,
            content: content,
            isContentHtml: args?.isContentHtml,
            buttons: [
                {
                    caption: args?.noButtonCaption ?? '아니요',
                    onclick: ($modal) => {
                        this.hide($modal);
                        if (typeof args?.noButtonOnclick === 'function') {
                            args?.noButtonOnclick($modal);
                        }
                    }
                },
                {
                    caption: args?.yesButtonCaption ?? '네',
                    onclick: ($modal) => {
                        this.hide($modal);
                        if (typeof args?.yesButtonOnclick === 'function') {
                            args?.yesButtonOnclick($modal);
                        }
                    }
                }
            ]
        });
    }
}

class Loading {
    /** @type {HTMLElement} */
    $element;

    /** @param {{$element?: HTMLElement}|undefined} args */
    constructor(args = {}) {
        args ??= {};
        if (args.$element == null) {
            const $element = document.createElement('div');
            $element.setAttribute('data-object', 'loading');
            const $icon = document.createElement('div');
            $icon.setAttribute('data-component', 'loading.icon');
            const $message = document.createElement('div');
            $message.setAttribute('data-component', 'loading.message');
            $element.append($icon, $message);
            document.body.prepend($element);
            args.$element = $element;
        }
        this.$element = args.$element;
    }

    /** @return {HTMLElement} */
    hide() {
        return this.$element.hide();
    }

    /** @return {HTMLElement} */
    show() {
        return this.$element.show();
    }
}

class CustomLabelObject {
    /** @type {HTMLLabelElement} */
    $element;
    /** @type {HTMLElement} */
    $caption;
    /** @type {HTMLElement[]} */
    $fields = [];
    /** @type {HTMLElement|undefined} */
    $hintWrapper;
    /** @type {HTMLElement|undefined} */
    $warningWrapper;

    /** @param {{$element: HTMLLabelElement}} args */
    constructor(args) {
        this.$element = args.$element;
        this.$caption = this.$element.querySelector('[data-component~="label.caption"]');
        this.$fields = Array.from(this.$element.querySelectorAll('[data-component~="label.field"]'));
        this.$hintWrapper = this.$element.querySelector('[data-component~="label.hintWrapper"]');
        this.$warningWrapper = this.$element.querySelector('[data-component~="label.warningWrapper"]');
    }

    hideHint() {
        this.$hintWrapper?.hide();
    }

    hideWarning() {
        this.$warningWrapper?.hide();
    }

    /**
     * @param {string|undefined} text
     * @return {boolean} */
    showHint(text = undefined) {
        if (this.$hintWrapper == null) {
            return false;
        }
        if (typeof text === 'string') {
            this.$hintWrapper.querySelector('[data-component="label.messageCaption"]').innerText = text;
        }
        this.$hintWrapper.show();
        return true;
    }

    /**
     * @param {string|undefined} text
     * @return {boolean} */
    showWarning(text = undefined) {
        if (this.$warningWrapper == null) {
            return false;
        }
        if (typeof text === 'string') {
            this.$warningWrapper.querySelector('[data-component="label.messageCaption"]').innerText = text;
        }
        this.$warningWrapper.show();
        return true;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.dialog = new Dialog({
        $element: document.body.querySelector(':scope > [data-object="dialog"]')
    });
    window.loading = new Loading({
        $element: document.body.querySelector(':scope > [data-object="loading"]')
    });
    const labelObjectMap = {};
    document.body.querySelectorAll('[data-object="label"]').forEach(($label) => {
        const name = $label.getAttribute('data-name');
        if (name == null) {
            console.warn('커스텀 라벨 오브젝트가 이름(data-name) 속성을 가지고 있지 않음으로 생략합니다.', $label);
        } else if (labelObjectMap[name] != null) {
            console.warn(`커스텀 라벨 오브젝트 중 주어진 이름(${name})이 중복되어 할당되어 있음으로 생략합니다.`, $label);
        } else {
            labelObjectMap[name] = new CustomLabelObject({
                $element: $label
            });
        }
    });
    window.labelObjectMap = labelObjectMap;
});
















