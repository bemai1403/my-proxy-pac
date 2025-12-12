function FindProxyForURL(url, host) {
    // دامنه‌های یوتیوب و گوگل ویدیو (برای پخش روان)
    if (dnsDomainIs(host, ".youtube.com") ||
        dnsDomainIs(host, ".googlevideo.com") ||
        dnsDomainIs(host, ".ytimg.com") ||
        dnsDomainIs(host, ".ggpht.com") ||
        shExpMatch(host, "*youtube*") ||
        shExpMatch(host, "*googlevideo*")) {
        // failover به ۱۰ پروکسی US elite – یکی یکی امتحان می‌کنه
        return "PROXY 144.125.164.158:8080; " +
               "PROXY 3.232.220.76:80; " +
               "PROXY 34.135.166.24:80; " +
               "PROXY 154.17.224.118:80; " +
               "PROXY 38.54.101.90:80; " +
               "PROXY 13.92.20.105:9080; " +
               "PROXY 209.97.150.167:8080; " +
               "PROXY 32.223.6.94:80; " +
               "PROXY 23.247.136.254:80; " +
               "PROXY 50.122.86.118:80; " +
               "DIRECT";
    }
    // بقیه ترافیک مستقیم (بدون پروکسی)
    return "DIRECT";
}
