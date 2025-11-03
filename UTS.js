class Cuti {
    constructor(nama, kuota) {
        this.nama = nama;
        this.kuota = kuota;
    }

    ajukanCuti(jumlah) {
        console.log(`${this.nama} mengajukan cuti selama ${jumlah} hari`);
    }

    tolak() {
        console.log("Kuota anda tidak cukup untuk mengajukan cuti ini");
    }
}

class CutiTahunan extends Cuti {
    constructor(nama) {
        super(nama, 12);
    }

    ajukanCuti(jumlah) {
        if (jumlah > this.kuota) {
            this.tolak();
        } else {  
            console.log(`${this.nama} mengajukan Cuti Tahunan selama ${jumlah} hari (maks 12 hari)`);
        }
    }
}

class CutiSakit extends Cuti {
    constructor(nama) {
        super(nama, 2);
    }

    ajukanCuti(jumlah) {
        if (jumlah > this.kuota) {
            this.tolak();
        } else {
             console.log(`${this.nama} mengajukan Cuti Sakit selama ${jumlah} hari (maks 2 hari)`);
        }
    }

}

class CutiMelahirkan extends Cuti {
    constructor(nama) {
        super(nama, 90);
    }

    ajukanCuti(jumlah) {
        if (jumlah > this.kuota) {
            this.tolak();
        } else {
            console.log(`${this.nama} mengajukan Cuti Melahirkan selama ${jumlah} hari (maks 90 hari)`);
        }
    }
}

const karyawan1 = new CutiTahunan("Cinta");
karyawan1.ajukanCuti(5);   

const karyawan2 = new CutiSakit("Bila");
karyawan2.ajukanCuti(3);  

const karyawan3 = new CutiMelahirkan("Salsa");
karyawan3.ajukanCuti(90);  
