-- Primary 서버 연결 config
CHANGE MASTER TO
    MASTER_HOST='db-master1',
    MASTER_USER='maxscale_monitor',
    MASTER_PASSWORD='1234',
    MASTER_PORT=3306,
    MASTER_CONNECT_RETRY=10;



