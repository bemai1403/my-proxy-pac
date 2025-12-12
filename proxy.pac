function FindProxyForURL(url, host) {
    // قوانین یوتیوب کامل
    if (dnsDomainIs(host, ".youtube.com") ||
        dnsDomainIs(host, ".youtu.be") ||
        dnsDomainIs(host, ".ytimg.com") ||
        dnsDomainIs(host, ".googlevideo.com") ||
        dnsDomainIs(host, ".youtube-nocookie.com") ||
        shExpMatch(host, "*googlevideo.com*") ||
        shExpMatch(url, "*youtube*") ||
        shExpMatch(url, "*googlevideo*")) {
        return "SOCKS5 127.0.0.1:1080; DIRECT";
    }
    return "DIRECT";
}
