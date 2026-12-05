const dialog = document.querySelector('#memory-dialog');
const openDialogButton = document.querySelector('.save-button');

openDialogButton.addEventListener('click', () => {
  dialog.showModal();
});
