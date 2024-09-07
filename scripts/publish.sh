#!/bin/bash

. ~/setawsenv.sh

# Variables - Update these with your specific details
AWS_REGION="eu-west-2"  # Replace with your AWS region
AWS_ACCOUNT_ID="512752756525"  # Replace with your AWS account ID
REPOSITORY_NAME="gptartwriter"  # Replace with your ECR repository name
IMAGE_NAME=gptartwriter
IMAGE_TAG="latest"  # You can set this to a specific version, e.g., v1.0.0

# Full URI for the ECR image
ECR_URI="${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/${REPOSITORY_NAME}:${IMAGE_TAG}"

# Authenticate Docker to ECR
echo "Authenticating Docker to ECR..."
aws ecr get-login-password --region "${AWS_REGION}" | docker login --username AWS --password-stdin "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"
if [ $? -ne 0 ]; then
  echo "Error: Authentication to ECR failed."
  exit 1
fi

# Build the Docker image
echo "Building Docker image..."
npx esbuild src/* --outdir=dist/ --bundle --platform=node --loader:.node=file

docker build -t "${IMAGE_NAME}:${IMAGE_TAG}" .
if [ $? -ne 0 ]; then
  echo "Error: Docker build failed."
  exit 1
fi

# Tag the image with the ECR URI
echo "Tagging Docker image..."
docker tag "${IMAGE_NAME}:${IMAGE_TAG}" "${ECR_URI}"
if [ $? -ne 0 ]; then
  echo "Error: Docker tag failed."
  exit 1
fi

# Push the image to ECR
echo "Pushing Docker image to ECR..."
docker push "${ECR_URI}"
if [ $? -ne 0 ]; then
  echo "Error: Docker push failed."
  exit 1
fi

echo "Docker image pushed to ECR successfully: ${ECR_URI}"
