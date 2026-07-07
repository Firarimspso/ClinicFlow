import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'clinicFlow',
  standalone: true
})
export class ClinicFlowPipe implements PipeTransform {
  transform(value: string): string {
    return value?.trim() ?? '';
  }
}
