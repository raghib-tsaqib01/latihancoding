class Siswa {
#nama;
#nilai;
constructor(nama,nilai){
    this.#nama = nama;
    this.#nilai = nilai;
}
getNama(){
    return this.#nama;
}
setNama(namabaru){
    this.#nama = namabaru;
}
getNilai(){
    return this.#nilai;
}
setNilai(nilaiBaru) {
    if (nilaiBaru >= 0 && nilaiBaru <=100){
        this.#nilai = nilaiBaru;
    }else{
        console.log("Nilai harus 0-100");
    }
} 
predikat(){
    if (this.#nilai >=90){
        return "A";
    } else if (this.#nilai >=80){
        return "B";
    } else if (this.#nilai >=60){
        return "C";
    }else{
        return "tidak ada predikat";
    }
}
lulus(){
    if (this.#nilai >= 75){
        return "Lulus";
    }else{
        return "Tidak lulus"
    }
}
}
const siswa1 = new Siswa("raghib",95);
console.log("Nama siswa: " + siswa1.getNama());
console.log("Nilai siswa: " + siswa1.getNilai());
//console.log(siswa1.getNama());
//siswa1.setNama("raghib");
//console.log(siswa1.getNilai());
//console.log(siswa1.predikat());
console.log("Predikat: " + siswa1.predikat());
console.log("Status: " + siswa1.lulus());   