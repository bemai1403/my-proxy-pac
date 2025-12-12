function FindProxyForURL(url, host) {
    if (dnsDomainIs(host, "youtube.com") ||
        dnsDomainIs(host, "youtu.be") ||
        dnsDomainIs(host, "ytimg.com") ||
        dnsDomainIs(host, "googlevideo.com")) {
        return "SOCKS5 127.0.0.1:1080; DIRECT";
    }
    return "DIRECT";
}
