FROM coturn/coturn:4.17.2-r0
COPY remote/coturn/turnserver.conf /etc/coturn/kiyahub.conf
COPY remote/coturn/entrypoint.sh /usr/local/bin/kiyahub-coturn
ENTRYPOINT ["/usr/local/bin/kiyahub-coturn"]
