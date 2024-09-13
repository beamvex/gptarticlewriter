. ~/setawsenv.sh

export AWS_REGION=eu-west-2
export IMAGE_NAME=gptartwriter

docker build . -t ${IMAGE_NAME}

docker run -it --rm \
    -e AWS_REGION="${AWS_REGION}" \
    -e AWS_ACCESS_KEY_ID="${AWS_ACCESS_KEY_ID}" \
    -e AWS_SECRET_ACCESS_KEY="${AWS_SECRET_ACCESS_KEY}" \
    -e AWS_SESSION_TOKEN="${AWS_SESSION_TOKEN}" \
    ${IMAGE_NAME} ls -ltrha
    
    # npx ts-node ./index.ts