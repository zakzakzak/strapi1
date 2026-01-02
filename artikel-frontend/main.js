fetch('http://localhost:1337/api/articles')
  .then(res => res.json())
  .then(res => {
    const container = document.getElementById('articles')

    res.data.forEach(item => {
      const div = document.createElement('div')
      div.className = 'article'

      // gabungkan semua text dari rich content
      const contentText = item.content
        .map(block =>
          block.children.map(child => child.text).join('')
        )
        .join('\n\n')

      div.innerHTML = `
        <h2>${item.title}</h2>
        <p>${contentText}</p>
      `

      container.appendChild(div)
    })
  })
