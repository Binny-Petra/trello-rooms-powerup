var t = TrelloPowerUp.iframe();
var params = new URLSearchParams(window.location.search);
var inSection = params.get('mode') === 'section';
var listEl = document.getElementById('list');
var addBtn = document.getElementById('addBtn');

function esc(s) {
return String(s || '').replace(/[&<>"]/g, function (c) {
return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
});
}

function fmtDate(d) {
if (!d) return '-';
var p = d.split('-');
return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : d;
}

function yesNo(v) {
return v ? '<span class="yes">Yes</span>' : '<span class="no">No</span>';
}

function openForm(idx, evt) {
var q = [];
if (idx !== null) q.push('edit=' + idx);
q.push(inSection ? 'ctx=modal' : 'from=list');
var url = './room-form.html?' + q.join('&');
var title = idx !== null ? 'Edit Room' : 'Add Room';
if (inSection) {
return t.modal({ title: title, url: url, height: 560, fullscreen: false });
}
return t.popup({ title: title, url: url, height: 520, mouseEvent: evt });
}

function roomHtml(r, i) {
return '<div class="room">' +
'<div class="room-head"><span class="room-name">' + esc(r.name || 'Room') + '</span>' +
'<button type="button" class="edit" data-edit="' + i + '">Edit</button></div>' +
'<div class="grid">' +
'<div class="lbl">Material type</div><div class="val">' + (esc(r.materialType) || '-') + '</div>' +
'<div class="lbl">Door / panel colour</div><div class="val">' + (esc(r.colour) || '-') + '</div>' +
'<div class="lbl">Door / panel supplier</div><div class="val">' + (esc(r.supplier) || '-') + '</div>' +
'<div class="lbl">Materials ordered</div><div class="val">' + yesNo(r.materialsOrdered) + '</div>' +
'<div class="lbl">Tentative install date</div><div class="val">' + fmtDate(r.tentativeInstallDate) + '</div>' +
'<div class="lbl">Installation completed</div><div class="val">' + yesNo(r.installationCompleted) + '</div>' +
'</div></div>';
}

function render() {
return t.get('card', 'shared', 'rooms', []).then(function (rooms) {
if (!rooms.length) {
listEl.innerHTML = '<p class="empty">No rooms added yet.</p>';
} else {
listEl.innerHTML = rooms.map(roomHtml).join('');
}
return fit();
});
}

function fit() {
var h = document.getElementById('content').scrollHeight + 24;
return t.sizeTo(h);
}
window.addEventListener('load', function () { setTimeout(fit, 300); });

listEl.addEventListener('click', function (e) {
var b = e.target.closest('[data-edit]');
if (b) openForm(parseInt(b.getAttribute('data-edit'), 10), e);
});

addBtn.addEventListener('click', function (e) {
openForm(null, e);
});

t.render(function () {
return render();
});
render();
