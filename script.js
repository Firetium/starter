function updateTime() {

	  const now = new Date()

	  const h = String(now.getHours()).padStart(2, '0')

	  const m = String(now.getMinutes()).padStart(2, '0')

	  document.getElementById('time').innerText = `${h}:${m}`



	  const week = ['日', '一', '二', '三', '四', '五', '六']

	  const y = now.getFullYear()

	  const mon = now.getMonth() + 1

	  const d = now.getDate()

	  const w = week[now.getDay()]

	  document.getElementById('date').innerText = `星期${w} ${y}年${mon}月${d}日`

	}



	updateTime()

	setInterval(updateTime, 1000)



	const search = document.getElementById('searchInput')

	search.addEventListener('keydown', (e) => {

	  if (e.key === 'Enter') {

		const q = search.value.trim()

		if (q) {

		  window.open(`https://www.bing.com/search?q=${encodeURIComponent(q)}`, '_blank')

		  search.value = ''

		}

	  }

	})



	async function loadBingWallpaper() {

	  try {

		const res = await fetch('https://bing.biturl.top/?resolution=1920&format=json&index=0&mkt=zh-CN')

		const data = await res.json()

		const img = document.getElementById('bgImage')

		img.src = data.url

		img.onload = () => {

		  img.style.opacity = 1

		}

	  } catch (err) {

		console.log('壁纸加载失败，使用默认背景')

	  }

	}



	loadBingWallpaper()