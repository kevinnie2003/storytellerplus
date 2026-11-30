// 网站搬到了 kevinnie2003.github.io/botc-storyteller：旧网址原样跳过去（路径、房间号都带上）
;(function () {
  var p = location.pathname.replace(/^\/storytellerplus/, '')
  // 最早的玩家页面是 /pro/，后来改成 /online/
  p = p.replace(/^\/pro(\/|$)/, '/online$1')
  location.replace('/botc-storyteller' + (p || '/') + location.search + location.hash)
})()
