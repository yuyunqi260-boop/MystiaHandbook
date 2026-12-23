const tabs = document.getElementById("tabs");

const profile = document.getElementById("profile");

let mapIndex = 0;

const mapPicker = document.getElementById("mapPicker");

function renderGuestTabs(){

    tabs.innerHTML = "";

    console.log("地图数据库", maps);

	console.log("当前地图下标", mapIndex);

	console.log("当前地图数据", maps[mapIndex]);

    // 获取当前地图的稀客下标数组
    const list = maps[mapIndex].rare;

    for(let i = 0; i < list.length; i++){

        // 根据下标获取完整人物数据
        const guest = rareGuests[list[i]];

        const button = document.createElement("button");

        button.textContent = guest.name;

        button.onclick = function(){

            selectGuest(i);

        };

        tabs.appendChild(button);
    }

    // 默认选择当前地图第一位稀客
    selectGuest(0);
}

function selectGuest(i){

	const list = maps[mapIndex].rare;

    const guest = rareGuests[list[i]];

    for(let j = 0; j < tabs.children.length; j++){//高亮显示

    tabs.children[j].classList.toggle(
        "active", j === i
    );

	}

    profile.innerHTML = "";

    const portrait = document.createElement("div");//符卡内容

	portrait.className = "portrait";

	portrait.style.setProperty("--ink", guest.color);

    const img = document.createElement("img");

    const format = guest.format || "webp";//默认值是webp，如果遇到其他的值，就用其他的

    img.src = `../assets/images/characters/${guest.name}.${format}`;

    img.alt = guest.name;

    img.className = "portrait-img";

    portrait.appendChild(img);

	profile.appendChild(portrait);//单独给立绘设置背景

    const name = document.createElement("h2");

    name.textContent = guest.name;

    name.className = "seal";

    name.style.backgroundColor = guest.color;//人物主题颜色

    portrait.appendChild(name);

    const budget = document.createElement("p");

    budget.textContent = "预算：¥ " + guest.budget;

    profile.appendChild(budget);

    const preferences = document.createElement("div");

    preferences.innerHTML = `

    <h3>喜爱料理</h3>

    ${tags(guest.likes)}

    <h3>厌恶料理</h3>

    ${tags(guest.dislikes, "bad")}

    <h3>酒水偏好</h3>

    ${tags(guest.drinks, "blue")}

	`;

	profile.appendChild(preferences);

	const spell = document.createElement("div");

	spell.className = "spell";

	spell.innerHTML = `

    <button type="button"
            aria-expanded="false">✦ 符卡</button>

    <div class="tip">

        <b>奖励符卡</b>

        <p>${guest.spells[0]}</p>

        <b>惩罚符卡</b>

        <p>${guest.spells[1]}</p>

    </div>

	`;

	profile.appendChild(spell);

	const spellButton = spell.querySelector("button");

	spellButton.onclick = function(){

    const open = spell.classList.toggle("pinned");

    spellButton.setAttribute("aria-expanded", open);

	};

	const plans = document.getElementById("plans");

	let result = "";

	for(let j = 0; j < guest.plans.length; j++){//添加两个方案

    result += planCard(guest, guest.plans[j], j);

}

plans.innerHTML = result;

showDrinks(guest);//更新右侧酒水单

}

function tags(list , style = ""){//style没有就为空

	let result = "";

	for (let i = 0; i<list.length;i++){
 
		result += `<span class="tag ${style}">${list[i]}</span>`;

	}
	return result;
}

function planCard(guest, plan, index){

	const dish = items[0][plan.dish];

	const base = dish[6].split("、");

	const all = base.concat(plan.extra);

	if(all.length > 5){

    return "<section>配方超过五格，请检查食材。</section>";

	}

	const added = plan.extra.flatMap(function(name){

    return extraTags[name] || [];//没有找到标签的食材返回空数组，而不是unfinded

	});

	const finalTags = dish[4].concat(added);//合并原有标签

	const hits = guest.likes.filter(function(tag){

    	return finalTags.includes(tag);

	});

	const bad = guest.dislikes.filter(function(tag){//判断追加食材带来的反特性

    	return finalTags.includes(tag);

	});

	const conflict = dish[7].filter(function(tag){

    	return added.includes(tag);

	});

	let slots = "";

	for(let i = 0; i < 5; i++){

    const name = all[i];

    // 判断当前格子有没有食材
    if(!name){

        slots += `<div class="slot empty">空</div>`;

        continue;

    }

    // 判断是否属于追加食材
    const extra = i >= base.length;

    slots += `

        <div class="slot ${extra ? "extra" : ""}">

            <img src="../assets/images/ingredients/${name}.png"
                 alt="${name}">

            <small>${extra ? "＋" : ""}${name}</small>

        </div>

    `;

	}

	return `

    <section class="plan-card">

        <div class="line">

            <strong>
                ${index === 0
                    ? "Plan A　好感优先"
                    : "Plan B　收益优先"}
            </strong>

            <small>${dish[1]}</small>

        </div>

        <div class="dish">

            <img src="../assets/images/${dish[3]}"
                 alt="${dish[0]}">

            <h2>${dish[0]}</h2>

            <b>¥ ${dish[2]}</b>

        </div>

        <div class="slots">

            ${slots}

        </div>

        <div class="result">

            喜好 ${hits.length} 项

            ${tags(hits)}

        </div>

        ${bad.length > 0
            ? `<div class="result">
                 厌恶 ${tags(bad, "bad")}
               </div>`
            : ""}

        ${conflict.length > 0
            ? `<div class="result">
                 反特性冲突 ${tags(conflict, "bad")}
               </div>`
            : ""}

        ${hits.length < 3
            ? `<div class="warning">
                 未达到三项喜好
               </div>`
            : ""}

    </section>

	`;
}

function showDrinks(guest){

	const box = document.getElementById("drinks");

	box.innerHTML = "";

	for(let i = 0; i < guest.drinks.length; i++){

    	const tag = guest.drinks[i];

    	const title = document.createElement("h3");

    	title.textContent = tag;

    	box.appendChild(title);

    	const list = items[1].filter(function(drink){//选择符合偏好的酒水

    		return drink[4].includes(tag);
    	});

    	list.sort(function(a,b){

    		return a[2] - b[2];//按照价格从低到高
    	});

    	for(let j = 0; j < list.length; j++){//遍历筛选之后的酒水

    		const drink = list[j];

    		const row = document.createElement("div");

    		row.className = "drink";

    		row.innerHTML = `

        			<img src="../assets/images/${drink[3]}"
             		alt="${drink[0]}">

        			<span>${drink[0]}</span>

        			<b>¥${drink[2]}</b>

    		`;

    box.appendChild(row);

}



	}
}


mapPicker.onchange = function(){//表示下拉框选择的内容发生变化后执行函数。

    // 获取当前选择的地图下标
    mapIndex = Number(mapPicker.value);

    // 更新网页标题
    document.getElementById("mapTitle").textContent =
        maps[mapIndex].name + " · 稀客手册";

    // 重新生成人物按钮
    renderGuestTabs();

};


// 初次加载页面
renderGuestTabs();//初次加载时候选择第一个角色