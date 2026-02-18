const displayResult = (elementId, data) => {
   const element = document.getElementById(elementId);
   if (element) {
      element.innerHTML = JSON.stringify(data, null, 2);
   }
};

const task1 = () => {
   const artistTotals = listeningData.reduce((stats, song) => {
      if (!stats[song.artist]) {
         stats[song.artist] = 0;
      }
      stats[song.artist] += song.streams;
      return stats;
   }, {});

   const processedData = Object.keys(artistTotals).map((artistName) => {
      const streams = artistTotals[artistName];
      let tierLabel = "Silver";

      if (streams >= 10000000) {
         tierLabel = "Platinum";
      } else if (streams >= 5000000) {
         tierLabel = "Gold";
      }

      return {
         artist: artistName,
         totalStreams: streams,
         tier: tierLabel,
      };
   });

   processedData.sort((a, b) => b.totalStreams - a.totalStreams);

   displayResult("task1Answer", processedData);
};

const task2 = () => {
   const genreData = listeningData.reduce((group, song) => {
      let g = song.genre;
      
      if (!group[g]) {
         group[g] = {
            streamSum: 0,
            ratingSum: 0,
            count: 0
         };
      }

      group[g].streamSum += song.streams;
      group[g].ratingSum += song.rating;
      group[g].count++;

      return group;
   }, {});

   const finalMetrics = Object.keys(genreData).reduce((obj, genre) => {
      let data = genreData[genre];
      
      let avgStr = data.streamSum / data.count;
      let avgRat = data.ratingSum / data.count;
      
      let score = (avgStr / 1000000) * avgRat;

      obj[genre] = {
         avgStreams: avgStr,
         avgRating: Number(avgRat.toFixed(2)),
         songCount: data.count,
         engagementScore: Number(score.toFixed(2))
      };

      return obj;
   }, {});

   displayResult('task2Answer', finalMetrics);
};

const task3 = () => {
   const size = 4;
   let possibleWindows = [];

   for (let i = 0; i <= listeningData.length - size; i++) {
      let chunk = listeningData.slice(i, i + size);
      
      let chunkScore = chunk.reduce((total, song) => {
         let part1 = song.streams / 1000;
         let part2 = song.rating * 500;
         return total + part1 + part2;
      }, 0);

      possibleWindows.push({
         startIndex: i,
         endIndex: i + size - 1,
         songs: chunk.map(s => s.title),
         totalScore: chunkScore
      });
   }

   const bestResult = possibleWindows.reduce((prev, curr) => {
      if (curr.totalScore > prev.totalScore) {
         return curr;
      }
      return prev;
   });

   displayResult('task3Answer', bestResult);
};

const task4 = () => {
   const grouped = listeningData.reduce((acc, song) => {
      if (!acc[song.artist]) {
         acc[song.artist] = {};
      }
      if (!acc[song.artist][song.genre]) {
         acc[song.artist][song.genre] = [];
      }
      
      acc[song.artist][song.genre].push(song.streams);
      return acc;
   }, {});

   let multiGenreArtists = Object.entries(grouped).filter((item) => {
      let genres = Object.keys(item[1]);
      return genres.length >= 3;
   });

   const result = multiGenreArtists.map((item) => {
      let artistName = item[0];
      let genreObj = item[1];
      let allGenres = Object.keys(genreObj);
      
      let bestG = "";
      let maxAvg = 0;

      allGenres.forEach((g) => {
         let streams = genreObj[g];
         let sum = streams.reduce((a, b) => a + b, 0);
         let avg = sum / streams.length;

         if (avg > maxAvg) {
            maxAvg = avg;
            bestG = g;
         }
      });

      return {
         artist: artistName,
         genres: allGenres,
         genreCount: allGenres.length,
         bestGenre: bestG,
         bestGenreAvgStreams: Math.round(maxAvg)
      };
   });

   result.sort((a, b) => b.genreCount - a.genreCount);

   displayResult('task4Answer', result);
};

const task5 = () => {
   const topSongs = listeningData.filter((song) => {
      if (song.rating < 4.3) return false;
      if (song.streams < 2000000) return false;
      if (song.duration < 180 || song.duration > 240) return false;
      
      return true;
   })
   .map((song) => {
      let calc = (song.rating * 2) + (song.streams / 500000);
      
      return {
         title: song.title,
         artist: song.artist,
         qualityScore: Number(calc.toFixed(2))
      };
   })
   .sort((a, b) => {
      return b.qualityScore - a.qualityScore;
   })
   .slice(0, 10);

   displayResult('task5Answer', topSongs);
};

task1();
task2();
task3();
task4();
task5();
