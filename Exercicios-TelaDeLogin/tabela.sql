CREATE TABLE Usuarios (
    id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(45) NOT NULL,
    email VARCHAR(110) NOT NULL,
    telefone VARCHAR(15),
    sexo VARCHAR(15),
    data_nasc DATE,
    cidade VARCHAR(45),
    estado VARCHAR(45),
    endereco VARCHAR(45)
);
