let type = 0;/*下面函数要用的变量*/

let selected = 0;/*选中物品下标*/

let menu = [
  [],
  [],
  []
];/*菜单*/

let mapIndex = 0; //当前地图编号

const choices = document.getElementById("choices");//找到choice容器,在html里面是空的,但是容器存在

function changeType(n){
  type = n;

  choices.innerHTML = "";//type转变之前清除所有子目,不然会越加越多

  for (let i = 0; i < items[type].length; i++){

    const item = items[type][i];//item和items不一样，

    const button = document.createElement("button");

    button.title = item[0];

    button.innerHTML = 
      '<img src="../assets/images/' + item[3] + '">' +
    (item[2] ? '<small>¥' + item[2] + '</small>' : '');//找到图片地址,这段是ai写的,错了三次只能ai写了,代表备餐柜中的物品按钮

      button.onclick = function(){//表示给当前创建的按钮绑定一个函数，等到用户点击它时，再执行 choose(i)
        choose(i);
      };

    choices.appendChild(button);//按钮放入容器
  }
  choose(0);
}

function choose(i){

  selected = i;

  for (let j = 0; j < choices.children.length; j++) {//选中菜品添加active效果高亮显示，如果是selected正在选中的目标，那么添加，其他的就不添加，删去

    choices.children[j].classList.toggle(
        "active", j === selected
    );

  }

  const item = items[type][selected];

  console.log(choices.children[selected]);

  document.getElementById("pic").src=
    "../assets/images/"+item[3];

  document.getElementById("name").textContent =
        item[0] + (item[2] ? " ¥" + item[2] : "");//下方物品详情

  showDetails(item);
}


function addItem(){

  const group = menu[type];

  const message = document.getElementById("message");

  if (type !== 2 && group.includes(selected)){

    message.textContent = "已在当前配置中";

    return;
  }

  if (group.length >= 8){

    message.textContent = "菜单已满";

    return;

  }

  group.push(selected);

  message.textContent = 

    "已加入" + items[type][selected][0];


  console.log(JSON.stringify(menu));

  render();


}

function render(){

    const rows = ["dishes", "drinks", "tools"];

    const tools = menu[2].map(function(i){//取出已选厨具编号数组，依次将其中的元素传递给形参i。

    return items[2][i][0];//因为厨具在menu里面是有编号的，提取出来是数字，这里将其转换成具体的名称

    });

    let missing = 0;//统计当前有多少道料理缺少对应的厨具

    console.log("当前已配置厨具", tools);

    for(let t = 0; t < menu.length; t++){

        const row = document.getElementById(rows[t]);//获取当前分类器容器

        const group = menu[t];//获取当前分类已选的物品

        row.innerHTML = "";

        for(let slot = 0; slot < 8; slot++){

            const button = document.createElement("button");

            const index = group[slot];//获取该位置物品

            const item = items[t][index];

            if(!item){//写成index的话，0会被判为true，会导致无法显示

                button.className = "empty";

                button.textContent = "＋";

                button.onclick = function(){

                  changeType(t);

                };

            }else{

                button.title = "移除" + item[0];

                if(t === 0 || t === 1){//料理和酒水都需要显示名称

                  const name = document.createElement("span");

                  name.textContent = item[0];

                  button.appendChild(name);


                }

                if(t == 0){//只有料理需要厨具

                  const ok = tools.includes(item[1]);//判断厨具是否存在

                  const mark = document.createElement("b");

                  mark.appendChild(makeTool(item[1]));

                  mark.appendChild(
                    document.createTextNode(ok?"√" : "缺")
                    );

                  button.appendChild(mark);

                  if(!ok){

                    button.classList.add("missing");//如果厨具缺失就会执行的代码

                    missing++;
                  }
                }

                const img = document.createElement("img");//所有内容都需要图片

                img.src = "../assets/images/" + item[3];

                img.alt = item[0];

                button.appendChild(img);

                    

                button.onclick = function(){

                group.splice(slot, 1);

                document.getElementById("message").textContent =
                  "已移除" + item[0];

                render();



                };

              }


            row.appendChild(button);

        }

    }

    document.getElementById("summary").textContent =
    "料理 " + menu[0].length + "/8　" +
    "酒水 " + menu[1].length + "/8　" +
    "厨具 " + menu[2].length + "/8　" +
    "缺少厨具的料理 " + missing + " 道";

    analyze();


}
changeType(0);

render();



