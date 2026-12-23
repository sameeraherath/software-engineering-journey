# Stage 06 – AWS

Run your app in the cloud, safely and cheaply.

> ⚠️ Set up billing alerts **before** creating anything.

## Topics

- [ ] IAM (users, roles, policies, least privilege, MFA)
- [ ] Billing alerts and budgets
- [ ] EC2
- [ ] S3
- [ ] RDS
- [ ] VPC (subnets, route tables, security groups)
- [ ] Lambda
- [ ] CloudWatch (logs, metrics, alarms)
- [ ] Terraform (resources, variables, state, modules)

## Project: task-manager-aws-infra

**Goal:** Deploy task-manager to AWS using Terraform.

**Requirements**
- All infrastructure written in Terraform.
- VPC with public and private subnets.
- API on EC2 (or containers), database on RDS in a private subnet.
- Frontend hosted on S3.
- One Lambda for a small background job.
- CloudWatch logs and at least one alarm.
- Billing budget alert.
- Terraform state stored remotely, never committed.

**Done when**
- [ ] `terraform apply` builds everything and `terraform destroy` removes it.
- [ ] The app works on AWS.
- [ ] The repo README has an architecture diagram and cost notes.
- [ ] Pushed to GitHub.

> After this stage you can start applying for junior DevOps and cloud roles.

## My notes

