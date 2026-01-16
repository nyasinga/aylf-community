import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SpacesModule } from './spaces/spaces.module';
import { PostsModule } from './posts/posts.module';
import { CommentsModule } from './comments/comments.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),
    SpacesModule,
    PostsModule,
    CommentsModule,
  ],
})
export class AppModule {}

