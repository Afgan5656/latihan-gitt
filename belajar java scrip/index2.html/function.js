let productArray = [];
let kodeIncrement = 1;

// Fungsi untuk menyimpan produk
function saveproduct() {
    const NamaProduk = document.getElementById("NamaProduk").value;
    const HargaProduk = document.getElementById("HargaProduk").value;
    const Satuan = document.getElementById("Satuan").value; 
    const Kategori1 = document.getElementById("Kategori").value;
    const StokAwal = document.getElementById("StokAwal").value;
    const UrlGambar = document.getElementById("UrlGambar").value;
    const editindex = document.getElementById("save-button").getAttribute("data-edit-index");

    if (editindex !== null && editindex !== "") {
        // Edit produk
        productArray[editindex] = {
            KodeProduk: productArray[editindex].KodeProduk,
            NamaProduk,
            HargaProduk,
            Satuan,
            Kategori1,
            StokAwal,
            UrlGambar,
        };

        document.getElementById("save-button").removeAttribute("data-edit-index");
    } else {
        // Tambah produk baru
        const KodeProduk = "MD-" + String(kodeIncrement).padStart(3, "0");
        productArray.push({
            NamaProduk,
            KodeProduk,
            HargaProduk,
            Satuan,
            Kategori1,
            StokAwal,
            UrlGambar,
        });
        kodeIncrement++;
    }

    renderTable();
    clearForm();

    document.getElementById("KodeProduk").value = "MD-" + String(kodeIncrement).padStart(3, "0");
}

// Fungsi untuk merender tabel
function renderTable() {
    const tableBody = document.getElementById("ProductTable").getElementsByTagName("tbody")[0];
    tableBody.innerHTML = "";

    productArray.forEach((product, index) => {
        const row = tableBody.insertRow();
        validate_StokAwal = product.StokAwal   > 5 ? "color-StokAwal" : "color-StokAwal-false";
        row.innerHTML = `    
        <td>${index + 1}</td>
        <td>${product.KodeProduk}</td>
        <td>${product.NamaProduk}</td>
        <td>${product.HargaProduk}</td>
        <td>${product.Satuan}</td>
        <td>${product.Kategori1}</td>
        <td class="${validate_StokAwal}">${product.StokAwal}</td>
        <td><img src="${product.UrlGambar}" style="width: 80px; height: 80px;"></td>
        <td>
            <button onclick="editProduct(${index})">Edit</button>
            <button onclick="delateProduct(${index})">Delate</button>
        </td>`;
    });
}

// Fungsi untuk mengedit produk
function editProduct(index) {
    const product = productArray[index];

    document.getElementById("NamaProduk").value = product.NamaProduk;
    document.getElementById("HargaProduk").value = product.HargaProduk;
    document.getElementById("Satuan").value = product.Satuan;
    document.getElementById("Kategori").value = product.Kategori1;
    document.getElementById("StokAwal").value = product.StokAwal;
    document.getElementById("UrlGambar").value = product.UrlGambar;
    document.getElementById("save-button").setAttribute("data-edit-index", index);
}

// Fungsi untuk membersihkan form
function clearForm() {
    document.getElementById("NamaProduk").value = "";
    document.getElementById("HargaProduk").value = "";
    document.getElementById("Satuan").value = "";
    document.getElementById("Kategori").value = "";
    document.getElementById("StokAwal").value = "";
    document.getElementById("UrlGambar").value = "";
}

function delateProduct(index) {
    if (confirm("Delate")) {
        productArray.splice(index,1);
        renderTable();
    }
}