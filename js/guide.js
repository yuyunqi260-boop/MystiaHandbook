let showTags = false;

function showDetails(item){

  const info = document.getElementById("info");
  const toggle = document.getElementById("toggle");
  const related = document.getElementById("related")

  const level = document.getElementById("level");

  level.textContent = type === 0 ? "Lv." + item[5] : "";  

  related.innerHTML = "";

  toggle.hidden = type !== 0;

  toggle.textContent = showTags ? "查看食材" : "显示标签";

  if(type == 0){//选中料理的时候才有食材和标签的切换，

    if (showTags){

      info.innerHTML = 
          "正特性：<br>" + 
          makeTags(item[4],"positive") +
          "<br>反特性：<br>" +
          (makeTags(item[7],"negative") || "无");

    }else{

      info.textContent = 
          "厨具：" ;//写入厨具二字

          info.appendChild(makeTool(item[1]));//加入厨具图片

          info.appendChild(

            document.createTextNode(" "+item[1])//加入厨具名称

            );

          info.appendChild(document.createElement("br"));//换行

          info.appendChild(

            document.createTextNode("食材")

            );

          info.appendChild(makeIngredients(item[6]));

    }
  }
    else if(type == 1){

  info.innerHTML = makeTags(item[4], "positive");

    }
  else{

      info.textContent = "厨具"+item[0];

      items[0].forEach(function(dish,i){

        if (dish[1] == item[0]){

          const button = document.createElement("button");

          button.textContent = dish[0];

          button.onclick = function(){

            changeType(0);

            choose(i);

          }

          related.appendChild(button);//料理名称写入按钮



            }

      });

    }
  }

function toggleTags(){
  showTags = !showTags;

  showDetails(items[type][selected]);//它表示重新读取当前选中的物品数据，并更新详情区域。
}

function makeTags(tags , style){

  let result = "";

  for (let i = 0;i < tags.length ; i++){
    result +=
    '<span class = "tag '+ style + '">' + tags[i]+'</span>';
  }

  return result;

}

function makeIngredients(text){//接受输入的食材数据

  const ingredients = text.split("、");

  const box = document.createElement("span");

  box.className = "ingredients";//给新增的span加class

  for (let i = 0; i < ingredients.length; i++){//遍历食材数组

    const name = ingredients[i].trim();

    const img = document.createElement("img");//创建一个图片元素

    img.className = "ingredient";

    img.title = name;//悬停效果

    img.alt = name;//替代文字

    img.onerror = function(){
      img.replaceWith(document.createTextNode(name));
        };//图片如果加载失败自动显示文字，没考虑到这一层，是ai写的

    img.src = "../assets/images/ingredients/" + name + ".png";
      
      box.appendChild(img);  //图片装入容器返回

      }

      return box;
    }

    function makeTool(name){//匹配厨具图片

      const tool = items[2].find(function(entry){

        return entry[0] == name;

      });

      if (!tool){
        return document.createTextNode(name);//判断是否找到图片
      }

      const img = document.createElement("img");

      img.className = "tool-icon";

      img.src = "../assets/images/" + tool[3];

      img.title = name;

      img.alt = name;

      return img;//图片返回给调用者，不是直接插入

    }

    function analyze(){

    const currentGuests = maps[mapIndex].regular.map(function(i){

        return guests[i];

    });

    const box = document.getElementById("guests");

    box.innerHTML = "";

    for(let i = 0; i < currentGuests.length; i++){

        const guest = currentGuests[i];

        const row = document.createElement("details");

        row.innerHTML =
            "<summary>" + guest[0] + "</summary>" +
            "料理偏好：" + guest[1].join("、") +
            "<br>酒水偏好：" + guest[2].join("、");

        box.appendChild(row);

    }

}




