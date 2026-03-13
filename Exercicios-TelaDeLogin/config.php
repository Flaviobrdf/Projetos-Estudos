<?php
 $dbHost = 'Localhost';
 $dbUsername = 'root';
 $dbPassword ='123456';
 $dbName = 'formulario01';

 $conexao = new mysqli($dbHost,$dbUsername,$dbPassword, $dbName);

 if($coenxao->conect_errno)
 {
    echo "Erro";
 } else {
    echo "Conexao";
 }
?>