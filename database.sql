CREATE DATABASE client_management;

USE client_management;

CREATE TABLE clients(
client_id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100),
email VARCHAR(100),
address VARCHAR(200),
password VARCHAR(100)
);

CREATE TABLE meetings(
meeting_id INT AUTO_INCREMENT PRIMARY KEY,
meeting_topic VARCHAR(100),
number_of_people INT,
start_time DATETIME
);