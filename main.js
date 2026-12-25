const games = [
  { title: 'Minecraft', price: 1500, rating: 9 },
  { title: 'Terraria', price: 400, rating: 8 },
  { title: 'Among Us', price: 300, rating: 7 },
  { title: 'Super Game', price: 2500, rating: 10 },
  { title: 'Скучная игра', price: 100, rating: 3 },
  { title: 'Portal', price: 600, rating: 9 },
];

function buyGames(games, budget) {

  const goodGames = games.filter(function (game) {
    return game.rating >= 7;
  });

  
  const sortedGames = [...goodGames].sort(function (a, b) {
    return b.rating - a.rating;
  });

  const bought = [];
  let left = budget;

 
  for (let i = 0; i < sortedGames.length; i++) {
    const game = sortedGames[i];

    if (game.price <= left) {
      bought.push(game.title);
      left -= game.price;
    }
  }

  const spent = budget - left;

  return {
    bought: bought,
    spent: spent,
    left: left,
  };
}