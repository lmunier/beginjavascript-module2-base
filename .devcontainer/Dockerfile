
FROM node:24-alpine

# This image comes with a user node with uid/gid = 1000. We will use it.
ENV USERNAME=node

ARG GROUPNAME=${USERNAME}
ARG USER_UID=1000
ARG USER_GID=${USER_UID}

# Install programs
RUN apk update; \
    apk add \
        bash \
        git \
        openssh \
        sudo \
    ;

RUN echo ${USERNAME} ALL=\(root\) NOPASSWD:ALL > /etc/sudoers.d/${USERNAME}; \
    chmod 0440 /etc/sudoers.d/${USERNAME}

# Create workspace folder for user
RUN mkdir -p /dev
RUN chown ${USER_UID}:${USER_GID} -R /dev

# Add github to known hosts
RUN mkdir -p ~/.ssh; \
    ssh-keyscan github.com >> ~/.ssh/known_hosts; \
    ssh-keyscan gitlab.forge.hefr.ch >> ~/.ssh/known_hosts

# Switch to new user
USER ${USERNAME}

# Initialize npm
# Done in devcontainer.json
