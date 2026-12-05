/* Shared extension-only controls. Native inputs remain the source of truth. */
(() => {
    'use strict';
    let serial = 0, opened = null;
    const enhanced = new WeakMap();
    const accent = element => {
        const style = getComputedStyle(element);
        return style.getPropertyValue('--settings-accent-rgb').trim() || style.getPropertyValue('--accent-rgb').trim() || '157, 177, 210';
    };
    function emit(element) {
        element.dispatchEvent(new Event('input', {bubbles:true}));
        element.dispatchEvent(new Event('change', {bubbles:true}));
    }
    function close(restore = false) {
        if (!opened) return;
        const current = opened; opened = null;
        current.button.setAttribute('aria-expanded','false');
        current.button.removeAttribute('aria-activedescendant');
        current.menu.remove();
        if (restore && current.button.isConnected) current.button.focus();
    }
    function position() {
        if (!opened) return;
        const {button,menu} = opened;
        if (!button.isConnected || !button.getClientRects().length) {close();return;}
        const rect = button.getBoundingClientRect();
        const below = innerHeight - rect.bottom - 8, above = rect.top - 8;
        const upwards = below < 180 && above > below;
        menu.style.width = Math.min(Math.max(rect.width,180),innerWidth - 16)+'px';
        menu.style.left = Math.max(8,Math.min(rect.left,innerWidth - parseFloat(menu.style.width) - 8))+'px';
        menu.style.maxHeight = Math.max(40,Math.min(300,upwards ? above : below))+'px';
        menu.style.top = upwards ? 'auto' : rect.bottom+4+'px';
        menu.style.bottom = upwards ? innerHeight-rect.top+4+'px' : 'auto';
    }
    function highlight(index, reveal = true) {
        if (!opened) return;
        const items = opened.items;
        if (!items.length) return;
        opened.active = (index + items.length) % items.length;
        items.forEach((item,i)=>item.node.classList.toggle('is-active',i===opened.active));
        const node=items[opened.active].node;
        opened.button.setAttribute('aria-activedescendant',node.id);
        // Only scroll the menu itself, never Settings or the document.
        // Hover must not move the option away from the pointer before selection.
        if (reveal) {
            const top = node.offsetTop, bottom = top + node.offsetHeight;
            if (top < opened.menu.scrollTop) opened.menu.scrollTop = top;
            else if (bottom > opened.menu.scrollTop + opened.menu.clientHeight)
                opened.menu.scrollTop = bottom - opened.menu.clientHeight;
        }
    }
    function choose() {
        if (!opened) return;
        const {select,items,active} = opened, item=items[active];
        if (!item || select.disabled || item.option.disabled || item.option.parentElement?.disabled) return;
        const index=item.option.index, changed=select.selectedIndex!==index;
        select.selectedIndex=index;
        close(true);
        enhanced.get(select)?.sync();
        if (changed) emit(select);
    }
    function open(select,button) {
        close();
        if (select.disabled) return;
        const menu=document.createElement('div');menu.className='ss-choice-menu';menu.id=button.getAttribute('aria-controls');menu.setAttribute('role','listbox');
        menu.setAttribute('aria-label',button.getAttribute('aria-label') || 'Options');
        menu.style.setProperty('--ss-control-accent',accent(select));
        opened={select,button,menu,items:[],active:0,typed:'',typedAt:0};
        for (const child of select.children) {
            const group=child.tagName==='OPTGROUP';
            if (group) {const heading=document.createElement('div');heading.className='ss-choice-group';heading.textContent=child.label;menu.append(heading);}
            for (const option of group ? child.children : [child]) {
                if (option.tagName!=='OPTION' || option.hidden) continue;
                const node=document.createElement('div');node.className='ss-choice-option';node.id='ss-option-'+(++serial);node.setAttribute('role','option');node.textContent=option.label;
                node.setAttribute('aria-selected',String(option.selected));
                const disabled=option.disabled || (group && child.disabled);
                node.setAttribute('aria-disabled',String(Boolean(disabled)));
                if (!disabled) {
                    const index=opened.items.length;opened.items.push({node,option});
                    if(option.selected)opened.active=index;
                    node.addEventListener('pointermove',()=>{if(opened?.menu===menu)highlight(index,false);});
                    node.addEventListener('pointerdown',e=>{
                        if(e.button!==0 || e.pointerType==='touch')return;
                        e.preventDefault();e.stopPropagation();
                        if(opened?.menu===menu){opened.active=index;choose();}
                    });
                    node.addEventListener('mousedown',e=>e.preventDefault());
                    node.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(opened?.menu===menu){opened.active=index;choose();}});
                }
                menu.append(node);
            }
        }
        document.body.append(menu);button.setAttribute('aria-expanded','true');position();highlight(opened.active);
    }
    function enhanceSelect(select) {
        if (enhanced.has(select) || select.multiple || select.size>1) return;
        const wrap=document.createElement('span');wrap.className='ss-choice';
        const button=document.createElement('button');button.type='button';button.className='ss-choice-button';
        button.setAttribute('role','combobox');button.setAttribute('aria-haspopup','listbox');button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','ss-list-'+(++serial));
        const text=document.createElement('span');text.className='ss-choice-value';const arrow=document.createElement('span');arrow.className='ss-choice-arrow';arrow.setAttribute('aria-hidden','true');button.append(text,arrow);
        select.before(wrap);wrap.append(select,button);select.classList.add('ss-native-choice');select.tabIndex=-1;select.setAttribute('aria-hidden','true');
        function sync() {
            text.textContent=select.selectedOptions[0]?.label || '';
            button.disabled=select.disabled;
            const name=select.getAttribute('aria-label') || Array.from(select.labels || []).map(label=>Array.from(label.childNodes).filter(n=>n!==wrap).map(n=>n.textContent).join(' ').trim()).join(' ') || select.title || 'Choose an option';
            button.setAttribute('aria-label',name);
            button.title=select.title;
            wrap.hidden=select.hidden || select.style.display==='none';
            if (opened?.select===select && (select.disabled || wrap.hidden)) close();
        }
        enhanced.set(select,{sync});sync();
        button.addEventListener('click',e=>{e.preventDefault();sync();if(opened?.select===select)close();else open(select,button);});
        button.addEventListener('keydown',e=>{
            if (e.key==='Tab'){close();return;}
            if (e.key==='Escape'){if(opened){e.preventDefault();e.stopPropagation();close(true);}return;}
            if (['ArrowDown','ArrowUp','Home','End','Enter',' '].includes(e.key)) {
                e.preventDefault();const wasOpen=opened?.select===select;
                if (!wasOpen) {open(select,button);return;}
                if (e.key==='Enter' || e.key===' ')choose();
                else highlight(e.key==='Home'?0:e.key==='End'?opened.items.length-1:opened.active+(e.key==='ArrowUp'?-1:1));
            } else if(e.key.length===1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
                e.preventDefault();if(opened?.select!==select)open(select,button);
                if(!opened)return;
                const now=Date.now();opened.typed=now-opened.typedAt>700?e.key:opened.typed+e.key;opened.typedAt=now;
                const index=opened.items.findIndex(item=>item.option.label.toLocaleLowerCase().startsWith(opened.typed.toLocaleLowerCase()));if(index>=0)highlight(index);
            }
        });
        select.addEventListener('change',sync);
        button.addEventListener('focus',sync);
    }
    function enhanceNumber(input) {
        if(enhanced.has(input))return;
        const wrap=document.createElement('span');wrap.className='ss-number';
        input.before(wrap);wrap.append(input);
        for(const [label,direction] of [['▴',1],['▾',-1]]) {
            const button=document.createElement('button');button.type='button';button.className='ss-number-step '+(direction>0?'ss-number-up':'ss-number-down');button.textContent=label;
            button.setAttribute('aria-label',(direction<0?'Decrease':'Increase')+' '+(input.getAttribute('aria-label') || input.name || 'value'));
            wrap.append(button);
            button.addEventListener('click',e=>{
                e.preventDefault();if(input.disabled || input.readOnly)return;
                const previous=input.value;
                try {direction<0?input.stepDown():input.stepUp();}catch{return;}
                input.focus();if(previous!==input.value)emit(input);
            });
        }
        function sync(){wrap.hidden=input.hidden || input.style.display==='none';wrap.querySelectorAll('button').forEach(b=>b.disabled=input.disabled || input.readOnly);}
        enhanced.set(input,{sync});sync();
    }
    function scan(root) {
        if(root.nodeType!==1 && root!==document)return;
        if(root.matches?.('select'))enhanceSelect(root);
        if(root.matches?.('input[type="number"]'))enhanceNumber(root);
        root.querySelectorAll('select,input[type="number"]').forEach(el=>el.tagName==='SELECT'?enhanceSelect(el):enhanceNumber(el));
    }
    scan(document);
    new MutationObserver(records=>{
        const updates=new Set();
        for(const record of records){
            if(record.type==='childList')record.addedNodes.forEach(scan);
            const target=record.target.nodeType===1?record.target:record.target.parentElement;
            const control=target?.closest('select,input[type="number"]');if(control)updates.add(control);
        }
        updates.forEach(el=>enhanced.get(el)?.sync());
        if(opened && !opened.button.isConnected)close();
    }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['disabled','readonly','hidden','selected','label','value']});
    document.addEventListener('pointerdown',e=>{if(opened && !opened.menu.contains(e.target) && !opened.button.contains(e.target))close();},true);
    document.addEventListener('focusin',e=>{if(opened && e.target!==opened.button && !opened.menu.contains(e.target))close();});
    document.addEventListener('scroll',e=>{if(opened && !opened.menu.contains(e.target))close();},true);
    window.addEventListener('resize',()=>close());
})();
