let hari = 'Minggu';

switch (hari) {
    case 'Senin':
        console.log('Sekarang adalah hari Senin');
        break;
    case 'Selasa':
        console.log('Sekarang adalah hari Selasa');
        break;
    case 'Rabu':
        console.log('Sekarang adalah hari Rabu');
        break;
    case 'Kamis':
        console.log('Sekarang adalah hari Kamis');
        break;
    case 'Jumat':
        console.log('Sekarang adalah hari Jumat');
        break;
    case 'Sabtu':
        console.log('Sekarang adalah hari Sabtu');
        break;
    default:
        console.log('Hari tidak diterima');
}

switch (hari) {
    case 'Selasa':;
    case 'Kamis':
        console.log('Jam 19.15 sampai 20.15');
        break;
    case 'Sabtu':
        console.log('Jam 10.00 sampai 12.00');
        break;
    default:
        console.log('Mini bootcamp libur');
        break;
}