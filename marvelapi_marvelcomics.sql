CREATE DATABASE  IF NOT EXISTS `marvelapi` /*!40100 DEFAULT CHARACTER SET utf8mb3 */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `marvelapi`;
-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: marvelapi
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `marvelcomics`
--

DROP TABLE IF EXISTS `marvelcomics`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `marvelcomics` (
  `idcomic` int NOT NULL AUTO_INCREMENT,
  `comicname` varchar(100) DEFAULT NULL,
  `maincharacter` tinyint DEFAULT NULL,
  `writer` varchar(100) DEFAULT NULL,
  `artist` varchar(100) DEFAULT NULL,
  `releasedate` date DEFAULT NULL,
  PRIMARY KEY (`idcomic`),
  KEY `FK_CHARACTER_idx` (`maincharacter`),
  CONSTRAINT `FK_CHARACTER` FOREIGN KEY (`maincharacter`) REFERENCES `marvelcharacters` (`characterid`)
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb3;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `marvelcomics`
--

LOCK TABLES `marvelcomics` WRITE;
/*!40000 ALTER TABLE `marvelcomics` DISABLE KEYS */;
INSERT INTO `marvelcomics` VALUES (1,'The Amazing Spiderman #1',66,'Stan Lee','Steve Ditko','1963-03-01'),(2,'Civil War: The Confession #1',7,'Ed Brubaker','Michael Lark','2007-05-02'),(3,'Fantastic Four #48',43,'Stan Lee','Jack Kirby','1966-04-03'),(4,'Thunderbolts #110',72,'Warren Ellis','Mike Deodato','2007-03-04'),(5,'The Inmortal Iron Fist #16',34,'Matt Fraction','David Aja','2007-01-08'),(6,'Avengers vol.1 #500',7,'Brian Michael Bendis','David Finch','2004-09-12'),(7,'Daredevil #82',12,'Ed Brubaker','Michael Lark','2006-04-09'),(8,'Fury: MAX #13',50,'Peter David','Rich Buckler','2012-07-08'),(9,'Incredible Hulk vol.2 #34',32,'Bruce Jones','John Romita Jr.','2002-01-06'),(10,'Marvel Graphic Novel vol.1 #49',16,'Rogern Stern','Mike Mignola','1989-07-13'),(11,'Age of Ultron #8',70,'Brian Michael Bendis','Joe Quesada','2013-05-08'),(12,'Astonishing X-Men vol.3 #10',11,'Joss Wheddon','John Cassaday','2004-07-23'),(13,'The Infinity War #1',68,'Jim Starlin','Ron Lim','1992-06-11'),(14,'Iron Man #120',35,'David Michelinie','Bob Layton','1979-03-11'),(15,'The Amazing Spiderman #244',18,'Roger Stern','Al Milgrom','1983-03-04'),(16,'Thor #260',51,'Walter Simonson','Walter Simonson','1977-06-09'),(17,'Black Panther: World of Wakanda #5',2,'Roxane Gay','Alitha Martinez','2017-01-07'),(18,'The Vision vol.2 #5',73,'Tom King','Gabriel Hernandez Walta','2008-06-01'),(19,'Silver Surfer vol.7 #12',58,'Dan Slott','Michael Allred','2014-05-01'),(20,'Annual #1',25,'Matt Fraction','David Aja','2012-10-09'),(21,'Alias #3',36,'Brian Michael Bendis','Michael Gaydos','2001-11-30'),(22,'Captain America vol.5 #8',4,'Ed Brubaker','Steve Epting','2005-09-04'),(23,'Tales of Suspense #52',3,'Stan Lee','Jack Kirby','1964-01-10'),(24,'Daredevil #158',5,'Frank Miller','Klaus Janson','1979-05-02'),(25,'Civil War II',6,'Michele Fazekas','Kris Anka','2016-10-21');
/*!40000 ALTER TABLE `marvelcomics` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-06-24 16:02:47
