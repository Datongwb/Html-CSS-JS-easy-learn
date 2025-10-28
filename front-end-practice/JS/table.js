// 新增数据函数
function addRow() {
    var table = document.getElementById('table');
    // console.log(table);
    // 获取插入的位置（获取当前表格的行数）
    var length = table.rows.length;
    // console.log(length);
    // 插入行节点（在最后一行插入新行）
    var newRow = table.insertRow(length);
    console.log(newRow);
 
    // 插入列节点对象
    var nameCol = newRow.insertCell(0);
    var phoneCol = newRow.insertCell(1);
    var hobbyCol = newRow.insertCell(2);
    var operationCol = newRow.insertCell(3);
 
    // 修改节点文本内容
    nameCol.innerHTML = '未命名';
    phoneCol.innerHTML = '无联系方式';
    hobbyCol.innerHTML = '无兴趣爱好';
    operationCol.innerHTML = '<button onclick="editRow(this)">编辑</button><button onclick="deleteRow(this)">删除</button>';
}
 
// 删除数据函数
function deleteRow(button) {
    // console.log(button);
    // 通过按钮找到其所在的行：按钮的父节点时操作列单元格，单元格的节点时行
    var row = button.parentNode.parentNode;
    console.log(row);
    // 从行的父节点（表格）中移除当前行
    row.parentNode.removeChild(row);
}
 
// 编辑数据函数（通过弹窗修改当前行的内容）
function editRow(button) {
    // console.log(button);
    var row = button.parentNode.parentNode;
    var name = row.cells[0];
    var phone = row.cells[1];
    var hobby = row.cells[2];
 
    var inputName = prompt("请输入名字：");
    var inputPhone = prompt("请输入联系方式：");
    var inputHobby = prompt("请输入兴趣爱好：");
 
    name.innerHTML = inputName;
    phone.innerHTML = inputPhone;
    hobby.innerHTML = inputHobby;
}