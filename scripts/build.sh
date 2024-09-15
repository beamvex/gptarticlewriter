. ~/setawsenv.sh

export AWS_REGION=eu-west-2
export IMAGE_NAME=gptartwriter

docker build . --rm -t ${IMAGE_NAME}
