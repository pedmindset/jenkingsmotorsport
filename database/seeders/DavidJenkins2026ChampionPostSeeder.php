<?php

namespace Database\Seeders;

use App\Models\BlogPost;
use App\Models\Category;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Database\Seeder;

/**
 * Idempotent seeder for the 2026 BTRC champion Paddock Pass article.
 *
 * Creates or updates the post by slug without touching unrelated content.
 */
class DavidJenkins2026ChampionPostSeeder extends Seeder
{
    /**
     * Canonical slug for the champion article.
     */
    public const SLUG = 'david-jenkins-2026-british-truck-racing-champion';

    /**
     * Seed or refresh the champion blog post.
     */
    public function run(): void
    {
        $category = Category::query()->updateOrCreate(
            ['slug' => 'championship'],
            ['name' => 'Championship'],
        );

        $racingNews = Tag::query()->updateOrCreate(
            ['slug' => 'racing-news'],
            ['name' => 'Racing News'],
        );

        $season2026 = Tag::query()->updateOrCreate(
            ['slug' => 'season-2026'],
            ['name' => 'Season 2026'],
        );

        $content = <<<'CHAMPION_MARKDOWN'
David Jenkins won the 2026 British Truck Racing Championship Division 1 title on Sunday 1 November at Brands Hatch. In the #69 MAN TGX, he clinched it with two races to spare after a Saturday double and fifth in Sunday's first race. It is his first crown since 2011, by 32.5 points over Stuart Oliver.

On Saturday 31 October the #69 led a pack through a Brands Hatch corner — the kind of pace that set up the title run the following day.

In February we called 2026 [the reset](https://jenkinstrucksports.com/blog/the-reset-why-2026-is-the-year-of-the-predator). We said the focus was the #1 plate. The Man in Black delivered.

![David Jenkins celebrates the 2026 British Truck Racing Championship title on the cab of the #69 MAN TGX at Brands Hatch](/images/jenkins-2026-champion-trophy.webp "David Jenkins celebrates the title at Brands Hatch. Photo: Az Edwards / AE-Photography.co.uk")

## How did David Jenkins win the 2026 BTRC title?

He arrived in Kent leading the championship. He left Saturday with a stranglehold on it.

**Race 1.** Stuart Oliver started from pole in his Volvo VNL, but contact with Craig Reid at Druids put Oliver in the gravel and brought out the red flag. Jenkins led the restart from pole and was never headed across 13 laps. Ricky Collett finished second, more than six seconds back, with Steve Powell third. Three MAN TGX trucks on the rostrum.

**Race 2.** Craig Reid started on pole. Jenkins passed him on the opening lap and pulled clear across 16 laps to win again.

Two wins from two. By Saturday night the lead was [50 points, with 63 still on the table](https://www.msv.com/news/2026/oct/31/trucksfireworkssat26).

## When did Jenkins clinch the championship?

The title could be settled in Sunday's first race. Nothing came easy. Jenkins started from the fourth row. Oliver, his title rival, started on pole.

Oliver did everything he could. He led from the front and held off John Bowler to win. A mid-race red flag forced a restart, which wiped Oliver's fastest lap from the record. That bonus point went to Bowler instead.

Behind them, Jenkins kept the truck clean and kept the points coming. He crossed the line **fifth**, and the maths was done. With two races still to run, nobody could catch the #69.

[Jenks celebrated the way only he could](https://www.msv.com/news/2026/nov/1/british-truck-racing-jenkins-crowned-btrc-champion-for-the-second-time): standing on top of the MAN TGX cab in front of a packed, sold-out Trucks and Fireworks crowd.

> "When you say that I'm Division 1 champion out loud it sounds amazing," [Jenkins told the championship afterwards](https://btrc.co/david-jenkins-revels-in-long-awaited-title-success/). "It still doesn't feel real. On Saturday night I went to bed at half eight and was awake at three; I was just sat there wondering how the day was going to go.
>
> "In the end it worked out perfectly. Honestly, my job has been so easy this weekend because the truck that the team has given me has been incredible. We've had immense pace and that was proven in races one and two."

With the pressure off, Oliver won the penultimate race of the season to lock down vice-champion. As darkness settled over the Indy circuit, Simon Reid took the final win of 2026.

## What are the official 2026 BTRC Division 1 standings?

The official final classification, as published by the [British Truck Racing Championship](https://btrc.co/standings/), is:

| Pos | Driver | Truck | Points |
|---:|---|---|---:|
| 1 | **David Jenkins** | MAN TGX #69 | **506.5** |
| 2 | Stuart Oliver | Volvo VNL | 474 |
| 3 | Michael Oliver | — | 394 |
| 4 | Craig Reid | — | 382 |
| 5 | Nathan Smith | — | 376 |

Jenkins's winning margin was **32.5 points**. The full table is on our [2026 season page](/season). His career record — including this second title, and the 2011 crown that came before it — is on the [championship page](/championship).

- **First BTRC title since 2011**
- Clinched **with two races to spare**
- **Back-to-back wins** on the final Saturday
- 2025 result: 3rd overall, 413 points. 2026 result: **Champion.**

## Did the Le Mans round count toward the championship?

Yes. The 26–27 September meeting at the Circuit Bugatti was the penultimate [Division 1 championship round](https://btrc.co/le-mans-set-to-host-penultimate-division-1-showdown/) — four races in France, then five at Brands Hatch to finish the year. Those Le Mans results counted.

Jenkins left France with [a brace of podiums](https://btrc.co/jenkins-trucksport-scoop-team-of-the-weekend-award-at-le-mans/) and the championship lead, after the crew in the pits worked through the night to repair the truck. The team took home the Rydam Universal Team of the Weekend award. Our [Le Mans page](/le-mans) has the build-up to that trip.

The rest of the year was a war of attrition: Brands Hatch Indy, Thruxton, Pembrey, Snetterton, Donington Park, Le Mans, then back to Kent. Consistency did the damage. The winter work on cooling for the water-cooled braking system, and on low-end torque, was built for exactly this: brake deeper, launch harder, and finish every race. When it counted at Brands Hatch, the truck did all three.

## Thank you

To the crew in Stone, to our partners **Morris Lubricants, LKQ and Equipment Hub**, and to every fan who made the trip to Kent or followed from home: this title is yours too.

Congratulations also to **Callum Eason**, who won the Division 2 title in the final race of the season, and to Stuart Oliver, a ten-time champion, who made us earn every point.

The #1 plate is coming home. Now we defend it.

![David Jenkins and the Jenkins Motorsport team celebrate the 2026 British Truck Racing Championship in front of the #69 MAN TGX](/images/jenkins-2026-champion-team.webp "The Jenkins Motorsport team celebrates the 2026 title.")

## Frequently asked questions

**Who won the 2026 British Truck Racing Championship?**
David Jenkins won the 2026 British Truck Racing Championship Division 1 title, driving the #69 MAN TGX for Jenkins Motorsport. He clinched the championship at Brands Hatch on Sunday 1 November 2026 with two races to spare. It is his second Division 1 title, and his first since 2011.

**When and where did David Jenkins clinch the 2026 BTRC title?**
Jenkins sealed the title on Sunday 1 November 2026 at the Trucks and Fireworks finale at Brands Hatch. After winning both Saturday races, fifth place in Sunday's first race was enough to put the championship beyond reach, with two races still to run.

**What were the official 2026 BTRC Division 1 standings?**
The official final standings published by the British Truck Racing Championship list David Jenkins first on 506.5 points, Stuart Oliver second on 474 points, and Michael Oliver third on 394 points. Jenkins's winning margin was 32.5 points.

**Did the 2026 Le Mans truck racing round count toward the BTRC title?**
Yes. The 26–27 September meeting at the Circuit Bugatti, Le Mans, was the penultimate championship round and awarded Division 1 points. Jenkins scored a brace of podiums there and led the standings into the Brands Hatch finale.

**How many British Truck Racing Championship titles has David Jenkins won?**
Two. Jenkins first won the BTRC Division 1 title in 2011 and added a second crown in 2026, fifteen years later. In the seasons between, he finished in the top three overall five years in a row, including third in 2025 with 413 points.

**[ FOLLOW THE TEAM ]**
[Instagram](https://www.instagram.com/jenkinsmotorsportdevelopment/) | [Facebook](https://www.facebook.com/jenkins.trucksport/)

---

Sources:
- [British Truck Racing Championship official standings](https://btrc.co/standings/)
- [David Jenkins charges to Division 1 title glory — BTRC](https://btrc.co/david-jenkins-charges-to-division-1-title-glory/)
- [David Jenkins revels in long-awaited title success — BTRC](https://btrc.co/david-jenkins-revels-in-long-awaited-title-success/)
- [MSV: Jenkins crowned BTRC Champion for the second time](https://www.msv.com/news/2026/nov/1/british-truck-racing-jenkins-crowned-btrc-champion-for-the-second-time)
- [MSV: Jenkins does the double at Brands Hatch](https://www.msv.com/news/2026/oct/31/trucksfireworkssat26)
- [Brands Hatch: Trucks and Fireworks weekend ends with a bang](https://www.brandshatch.co.uk/news/2026/nov/1/trucks-and-fireworks-weekend-ends-with-a-bang-at-brands-hatch)
- [BTRC: Le Mans set to host penultimate Division 1 showdown](https://btrc.co/le-mans-set-to-host-penultimate-division-1-showdown/)
- [BTRC: Jenkins Trucksport scoop Team of the Weekend Award at Le Mans](https://btrc.co/jenkins-trucksport-scoop-team-of-the-weekend-award-at-le-mans/)
CHAMPION_MARKDOWN;

        $authorId = User::query()->where('email', 'emmarthurson@gmail.com')->value('id')
            ?? User::query()->where('is_admin', true)->value('id')
            ?? User::query()->value('id');

        $post = BlogPost::query()->updateOrCreate(
            [
                'slug' => self::SLUG,
            ],
            [
                'title' => 'THE CROWN: David Jenkins Is the 2026 British Truck Racing Champion',
                'excerpt' => 'Fifteen years. Five straight seasons in the top three. One weekend at Brands Hatch. David Jenkins and the #69 MAN TGX are the 2026 British Truck Racing Champions.',
                'content' => $content,
                'image_path' => '/images/jenkins-2026-champion-fireworks.webp',
                'is_featured' => true,
                'published_at' => now(),
                'author_id' => $authorId,
                'category_id' => $category->id,
            ],
        );

        $post->tags()->sync([$racingNews->id, $season2026->id]);

        if ($this->command !== null) {
            $this->command->info('David Jenkins 2026 champion blog post seeded successfully!');
        }
    }
}
