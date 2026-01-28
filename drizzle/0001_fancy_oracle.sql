CREATE TABLE `practice_records` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`vocabularyId` int NOT NULL,
	`categoryId` int NOT NULL,
	`inputText` varchar(255),
	`isCorrect` enum('correct','incorrect','partial') NOT NULL,
	`accuracy` decimal(5,2),
	`typingSpeed` decimal(8,2),
	`timeSpent` int,
	`practiceDate` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `practice_records_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_progress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`categoryId` int NOT NULL,
	`totalPracticed` int DEFAULT 0,
	`totalCorrect` int DEFAULT 0,
	`averageAccuracy` decimal(5,2) DEFAULT '0',
	`averageSpeed` decimal(8,2) DEFAULT '0',
	`lastPracticeDate` timestamp,
	`completedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_progress_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `vocabularies` (
	`id` int AUTO_INCREMENT NOT NULL,
	`categoryId` int NOT NULL,
	`english` varchar(255) NOT NULL,
	`chinese` text NOT NULL,
	`pronunciation` varchar(255),
	`difficulty` enum('beginner','intermediate','advanced') DEFAULT 'beginner',
	`exampleCode` text,
	`exampleUsage` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `vocabularies_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `vocabulary_categories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`slug` varchar(100) NOT NULL,
	`description` text,
	`icon` varchar(50),
	`order` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `vocabulary_categories_id` PRIMARY KEY(`id`),
	CONSTRAINT `vocabulary_categories_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `weak_areas` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`vocabularyId` int NOT NULL,
	`categoryId` int NOT NULL,
	`incorrectCount` int DEFAULT 0,
	`averageAccuracy` decimal(5,2),
	`lastAttemptDate` timestamp,
	`priority` enum('high','medium','low') DEFAULT 'medium',
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `weak_areas_id` PRIMARY KEY(`id`)
);
