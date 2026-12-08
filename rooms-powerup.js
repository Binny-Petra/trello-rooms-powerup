/* Prestige Joinery - Rooms Power-Up
Adds an "Add Room" card button that opens a small form (Material Type,
Door/Panel Colour, Door/Panel Supplier, Materials Ordered, Tentative
Installation Date, Installation Completed). Rooms are stored as
card-scoped Power-Up data (not visible to other power-ups/boards) and
shown back on the card as detail badges that can be tapped to edit.
*/

var ADD_ICON =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">' +
    '<circle cx="10" cy="10" r="9" fill="none" stroke="#44546F" stroke-width="1.5"/>' +
    '<path d="M10 6v8M6 10h8" stroke="#44546F" stroke-width="1.5" stroke-linecap="round"/>' +
    '</svg>'
    );

var ROOM_ICON =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">' +
    '<path d="M3 9.5 10 4l7 5.5" fill="none" stroke="#44546F" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<path d="M5 8.5V16h10V8.5" fill="none" stroke="#44546F" stroke-width="1.5" stroke-linejoin="round"/>' +
    '</svg>'
    );

function loadRooms(t) {
  return t.get('card', 'shared', 'rooms', []);
}

function roomSummary(room) {
  var bits = [];
  if (room.materialType) bits.push(room.materialType);
  if (room.colour) bits.push(room.colour);
  if (room.supplier) bits.push(room.supplier);
  if (room.materialsOrdered) bits.push('Materials ordered');
  if (room.installationCompleted) {
    bits.push('Installation complete');
  } else if (room.tentativeInstallDate) {
    bits.push('Install ' + room.tentativeInstallDate);
  }
  return bits.length ? bits.join(' - ') : 'Tap to add details';
}

TrelloPowerUp.initialize({
  'card-buttons': function (t) {
    return [
      {
        icon: ADD_ICON,
        text: 'Add Room',
        callback: function (t) {
          return t.popup({
            title: 'Add Room',
            url: './room-form.html',
            height: 480
          });
        }
      }
      ];
  },

  'card-badges': function (t) {
    return loadRooms(t).then(function (rooms) {
      if (!rooms.length) return [];
      return [
        {
          text: rooms.length + (rooms.length === 1 ? ' room' : ' rooms'),
          icon: ROOM_ICON,
          color: null
        }
        ];
    });
  },

  'card-detail-badges': function (t) {
    return loadRooms(t).then(function (rooms) {
      return rooms.map(function (room, idx) {
        return {
          title: room.name || 'Room',
          text: roomSummary(room),
          icon: ROOM_ICON,
          callback: function (t) {
            return t.popup({
              title: 'Edit ' + (room.name || 'Room'),
              url: './room-form.html?edit=' + idx,
              height: 520
            });
          }
        };
      });
    });
  }
});
