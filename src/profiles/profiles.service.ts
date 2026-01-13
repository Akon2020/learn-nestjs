import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProfileDto } from './dto/create-profile.dto';

@Injectable()
export class ProfilesService {
  private profiles = [
    {
      id: randomUUID(),
      name: 'Isaac Akonkwa',
      description: 'A FullStack JavaScript Developper',
    },
    {
      id: randomUUID(),
      name: 'Isaac Uriel',
      description:
        'Another FullStack JavaScript Developper focused on Web Applications',
    },
  ];
  findAll() {
    return this.profiles;
  }

  findOne(id: string) {
    return this.profiles.find((profile) => profile.id === id);
  }

  create(createProfileDto: CreateProfileDto) {
    const createProfile = { id: randomUUID(), ...createProfileDto };
    this.profiles.push(createProfile);
    return createProfile;
  }
}
