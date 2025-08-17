/*
provider "aws" {
  region = "us-west-2"
}

resource "aws_instance" "app_server" {
  ami           = "ami-12345678"
  instance_type = "t2.micro"
  count         = 3

tag {
    Name = "EnterpriseAppServer"
  }
}

resource "aws_rds_instance" "enterprise_db" {
  allocated_storage    = 20
  storage_type         = "gp2"
  engine               = "postgres"
  engine_version       = "13"
  instance_class       = "db.t2.micro"
  name                 = "enterprise_db"
  username             = "admin"
  password             = "${var.db_password}"
  parameter_group_name = "default.postgres13"
}

variable "db_password" {}
*/