var t = TrelloPowerUp.iframe();

var params = new URLSearchParams(window.location.search);
var editIdx = params.has('edit') ? parseInt(params.get('edit'), 10) : null;

var nameEl = document.getElementById('name');
var materialTypeEl = document.getElementById('materialType');
var colourEl = document.getElementById('colour');
var supplierEl = document.getElementById('supplier');
var materialsOrderedEl = document.getElementById('materialsOrdered');
var installDateEl = document.getElementById('installDate');
var installationCompletedEl = document.getElementById('installationCompleted');
var deleteBtn = document.getElementById('deleteBtn');
var cancelBtn = document.getElementById('cancelBtn');
var form = document.getElementById('roomForm');

function fillForm(room) {
  nameEl.value = room.name || '';
  materialTypeEl.value = room.materialType || '';
  colourEl.value = room.colour || '';
  supplierEl.value = room.supplier || '';
  materialsOrderedEl.checked = !!room.materialsOrdered;
  installDateEl.value = room.tentativeInstallDate || '';
  installationCompletedEl.checked = !!room.installationCompleted;
}

t.get('card', 'shared', 'rooms', []).then(function (rooms) {
  if (editIdx !== null && rooms[editIdx]) {
    fillForm(rooms[editIdx]);
    deleteBtn.style.display = 'inline-block';
  }
  t.sizeTo('#roomForm');
});

cancelBtn.addEventListener('click', function () {
  t.closePopup();
});

deleteBtn.addEventListener('click', function () {
  t.get('card', 'shared', 'rooms', []).then(function (rooms) {
    if (editIdx !== null) {
      rooms.splice(editIdx, 1);
    }
    return t.set('card', 'shared', 'rooms', rooms);
  }).then(function () {
    t.closePopup();
  });
});

form.addEventListener('submit', function (e) {
  e.preventDefault();

                      var room = {
                        name: nameEl.value.trim(),
                        materialType: materialTypeEl.value,
                        colour: colourEl.value.trim(),
                        supplier: supplierEl.value.trim(),
                        materialsOrdered: materialsOrderedEl.checked,
                        tentativeInstallDate: installDateEl.value,
                        installationCompleted: installationCompletedEl.checked
                      };

                      if (!room.name) {
                        nameEl.focus();
                        return;
                      }

                      t.get('card', 'shared', 'rooms', []).then(function (rooms) {
                        if (editIdx !== null) {
                          rooms[editIdx] = room;
                        } else {
                          rooms.push(room);
                        }
                        return t.set('card', 'shared', 'rooms', rooms);
                      }).then(function () {
                        t.closePopup();
                      });
});
