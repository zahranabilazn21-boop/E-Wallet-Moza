class User {
    constructor(username, balance=0) {
        this.username = username;
        this.balance = balance;
        this.investment = 0;
        this.loanTotal = 0;
        this.usdBalance = 0;
        this.accountOpened = false;
        this.history = [];
    }

    updateUI() {
        document.getElementById('balance').innerText = this.balance;
        document.getElementById('investment').innerText = this.investment;
        document.getElementById('loan').innerText = this.loanTotal;
        document.getElementById('usdBalance').innerText = this.usdBalance;
        document.getElementById('accountStatus').innerText = this.accountOpened ? 'Sudah memiliki rekening' : 'Belum memiliki rekening';

        const historyList = document.getElementById('history');
        historyList.innerHTML = '';
        this.history.slice().reverse().forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            historyList.appendChild(li);
        });
    }

    animateBalance() {
        const el = document.getElementById('balance');
        el.style.transition = "all 0.3s";
        el.style.transform = "scale(1.3)";
        setTimeout(()=>{ el.style.transform = "scale(1)"; }, 300);
    }

    topUp() {
        const amount = parseInt(document.getElementById('topupAmount').value);
        if(amount>0){
            this.balance += amount;
            this.history.push(`Top-Up: Rp ${amount}`);
            this.animateBalance();
            this.updateUI();
        } else alert('Jumlah top-up harus >0');
        document.getElementById('topupAmount').value='';
    }

    transfer() {
        const receiver = document.getElementById('receiver').value.trim();
        const amount = parseInt(document.getElementById('transferAmount').value);
        if(receiver===''||amount<=0){ alert('Input salah'); return;}
        if(amount>this.balance){ alert('Saldo tidak cukup'); return;}
        this.balance -= amount;
        this.history.push(`Transfer ke ${receiver}: Rp ${amount}`);
        this.animateBalance();
        this.updateUI();
        document.getElementById('receiver').value='';
        document.getElementById('transferAmount').value='';
    }

    qrisPay() {
        const amount = parseInt(document.getElementById('qrisAmount').value);
        if(amount>0 && amount<=this.balance){
            this.balance -= amount;
            this.history.push(`Bayar QRIS: Rp ${amount}`);
            this.animateBalance();
            this.updateUI();
        } else alert('Saldo tidak cukup atau input salah');
        document.getElementById('qrisAmount').value='';
    }

    invest() {
        const amount = parseInt(document.getElementById('investAmount').value);
        if(amount>0 && amount<=this.balance){
            this.balance -= amount;
            this.investment += amount;
            this.history.push(`Investasi: Rp ${amount}`);
            this.animateBalance();
            this.updateUI();
        } else alert('Saldo tidak cukup atau input salah');
        document.getElementById('investAmount').value='';
    }

    loan() {
        const amount = parseInt(document.getElementById('loanAmount').value);
        if(amount>0){
            this.balance += amount;
            this.loanTotal += amount;
            this.history.push(`Pinjaman diterima: Rp ${amount}`);
            this.animateBalance();
            this.updateUI();
        } else alert('Input salah');
        document.getElementById('loanAmount').value='';
    }

    openAccount() {
        if(!this.accountOpened){
            this.accountOpened = true;
            this.history.push('Rekening online dibuka');
            this.updateUI();
        } else alert('Rekening sudah ada');
    }

    buyValas() {
        const usd = parseFloat(document.getElementById('valasAmount').value);
        const rate = 15000; // simulasi kurs
        const totalRp = usd*rate;
        if(usd>0 && totalRp<=this.balance){
            this.balance -= totalRp;
            this.usdBalance += usd;
            this.history.push(`Beli USD ${usd} (~Rp ${totalRp})`);
            this.animateBalance();
            this.updateUI();
        } else alert('Saldo tidak cukup atau input salah');
        document.getElementById('valasAmount').value='';
    }
}

// Buat user contoh
const user = new User('MozaUser', 200000);
user.updateUI();